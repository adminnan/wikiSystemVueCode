<template>
    <a-layout>
      <a-layout style="padding: 0 24px 24px">
        <a-layout-content
          :style="{ background: '#fff', padding: '24px', margin: 0, minHeight: '280px' }"
        >
        <a-form layout="inline" :model="param">
          <a-form-item>
            <a-input v-model:value="param.name" placeholder="请输入姓名" style="width: 200px;">
            </a-input>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="searchHandleData"
            size="large">查询</a-button>
          </a-form-item>
          <a-form-item>
            <a-button type="primary" @click="add"
            size="large">新增</a-button>
          </a-form-item>
        </a-form>
      <a-table
        :columns="columns"
        :row-key="rowKeyFun"
        :data-source="level1"
        :pagination="false"
        :loading="loading"
        @change="handleTableChange"
      >
        <!-- <template #cover="{ text: cover }">
          <a-image v-if="cover" :src="headImg(cover)" alt="avatar"></a-image>
        </template>
        <template #category="{  record }">
          <span>{{ getCategoryName(record.category1Id) }} / {{ getCategoryName(record.category2Id) }}</span>
        </template> -->
        
        <!-- record -->
        <template #bodyCell="{ column,record  }">
          <template v-if="column.key=='name'">
            <!-- <a-image v-if="record.cover" :src="headImg2(record.cover)" alt="avatar"></a-image> -->
            <span>1111</span>
          </template>
          <template  v-else-if="column.key == 'action'">
            <a-space size="small">
              <a-button type="primary" @click="edit(record)">
                  编辑
              </a-button>
              <!-- <a-button type="primary" danger @click="handleDelete(record.id)">
                删除
              </a-button> -->
                <a-popconfirm
                title="您确认删除这条数据吗?"
                ok-text="确认"
                cancel-text="取消"
                @confirm="confirmDeleteEbook($event,record.id)"
                @cancel="cancelDeleteEbook"
              >
              <a-button type="primary" danger>
                删除
              </a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
      <!-- <div style="display: flex;justify-content: center;">
        <a-pagination v-model:current="TabCurrent" v-model:page-size="TabPageSize"
         :total="TabTotal" show-less-items @showSizeChange="onShowSizeChange"
         :page-size-options="pageSizeOptions" @change="onPageOrSizeChange" />
      </div> -->
        </a-layout-content>
      </a-layout>
    </a-layout>
  <a-modal
    title="分类表单"
    v-model:open="modalVisible"
    :confirm-loading="modalLoading"
    @ok="handleModalOk"
  >
    <a-form :model="category" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
      <a-form-item label="名称">
        <a-input v-model:value="category.name" />
      </a-form-item>
      <a-form-item label="父分类">
          <a-select
            ref="select"
            v-model:value="category.parent"
          >
            <a-select-option :value="0">无</a-select-option>
            <a-select-option v-for="categoryItem in level1"
            :key="categoryItem.id"
            :value="categoryItem.id" :disabled="category.id==categoryItem.id">
            {{ categoryItem.name }}
            </a-select-option>
          </a-select>
      </a-form-item>
      <a-form-item label="顺序">
        <a-input v-model:value="category.sort" type="textarea" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { StarOutlined, LikeOutlined, MessageOutlined } from '@ant-design/icons-vue';
import axios, { AxiosResponse } from 'axios';
import { message } from 'ant-design-vue';
import http from '../../request/http';
import { array2tree } from '../../utils/Tool';

const selectedKeys1 = ref<string[]>(['2']);
const selectedKeys2 = ref<string[]>(['1']);
const openKeys = ref<string[]>(['sub1']);
const categorys=ref<Array<{
  name:string,
  parent:number,
  sort:number
}>>([]);

const columns = [
        {
          title: '名称',
          dataIndex: 'name'
        },
        {
          title: '父分类',
          key:'parent',
          dataIndex:'parent'
        },
        {
          title: '顺序',
          dataIndex: 'sort'
        },
        {
          title: '操作',
          key: 'action'
        }
];
const pagination = ref({
        current: 1,
        pageSize: 10,
        total: 0
});

const TabCurrent=ref(1);
const TabPageSize=ref(10);

const TabTotal=ref(50);

// const pagination = ref(true);


const loading = ref(false);

const pageSizeOptions=ref<string[]>(['10', '20', '30', '40', '50']);
// -------- 表单 ---------
/**
       * 数组，[100, 101]对应：前端开发 / Vue
*/
const categoryIds = ref();
const category = ref<any>({});
const modalVisible = ref(false);
const modalLoading = ref(false);
let category2s: any;
const param = ref({
  name:''
});
interface level1Type {
  id:number,
  name:number,
  parent:number,
  children:{
    name:string,
    id:number,
    parent:number
  }
}
const level1 =  ref<Array<level1Type>>();
const fileList = ref([]);
const SERVER = 'http://127.0.0.1:8880';
const coverLoading = ref<boolean>(false);
const imageUrl = ref<string>('');

/**
      * 表格点击页码时触发
*/
const handleTableChange = (pagination: any) => {
        console.log("看看自带的分页参数都有啥：" + pagination);
        handleQuery({
          page: pagination.value.current,
          size: pagination.value.pageSize
        });
};

const confirmDeleteEbook=async (e:any,id:number)=>{
await handleDelete2(id);
}


const cancelDeleteEbook=()=>{
  message.info('您取消了删除操作');
}

const beforeUpload = (file: any) => {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
        if (!isJpgOrPng) {
          message.error('You can only upload JPG file!');
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isLt2M) {
          message.error('Image must smaller than 2MB!');
        }
        return isJpgOrPng && isLt2M;
};

const getCategoryName = (cid: number) => {
        // console.log(cid)
        let result = "";
        category2s.forEach((item: any) => {
          if (item.id === cid) {
            // return item.name; // 注意，这里直接return不起作用
            result = item.name;
          }
        });
        return result;
};

function getBase64(img: Blob, callback: (base64Url: string) => void) {
    const reader = new FileReader();
    reader.addEventListener('load', () => callback(reader.result as string));
    reader.readAsDataURL(img);
}

const handleChange = (info: any) => {
        if (info.file.status === 'upcoverLoading') {
          coverLoading.value = true;
          return;
        }
        if (info.file.status === 'done') {
          // Get this url from response in real world.
          getBase64(info.file.originFileObj, (base64Url: string) => {
            imageUrl.value = base64Url;
            coverLoading.value = false;
          });

          category.value.cover = SERVER + "/file/" + info.file.name;
        }
        if (info.file.status === 'error') {
          coverLoading.value = false;
          message.error('upload error');
        }
  };


const handleModalOk = () => {
        modalLoading.value = true;
        category.value.category1Id = categoryIds.value[0];
        category.value.category2Id = categoryIds.value[1];
        http.httpPost("/category/save", category.value).then((response:resType) => {
          modalLoading.value = false;
          const data = response.data; // data = commonResp
          if (data.success) {
            modalVisible.value = false;

            // 重新加载列表
            handleQuery({
              page: pagination.value.current,
              size: pagination.value.pageSize,
              name:''
            });
          } else {
            message.error(data.message);
          }
        });
};

      /**
       * 编辑
       */
const edit = (record: any) => {
        console.log(record);
        modalVisible.value = true;
        category.value = {...record};
        categoryIds.value = [category.value.category1Id, category.value.category2Id]
};

      /**
       * 新增
       */
const add = (record: any) => {
        modalVisible.value = true;
        category.value = {};
        categoryIds.value = [];
};
// 删除
const handleDelete = async (id: number) => {

    const data={id:id};
    const res=await http.httpPost('/category/deleteEbookById',data);
    if(res.success){
      message.success('操作成功');
      handleQuery({page:pagination.value.current,size:pagination.value.pageSize});
    }else{
      message.error('操作失败');
    }
};
// 删除信息2
const handleDelete2 = async (id: number) => {
    const data={id:id};
    const res=await http.httpGet('/category/deleteById',{params:{id:id}});
    if(res.success){
      message.success('操作成功');
      handleQuery({page:pagination.value.current,size:pagination.value.pageSize});
    }else{
      message.error('操作失败');
    }
};


const handleDeleteTest11 = (id: number) => {
        axios.delete("/category/deleteEbookById/",).then((response) => {
          const data = response.data; // data = commonResp
          if (data.success) {
            // 重新加载列表
            handleQuery({
              page: pagination.value.current,
              size: pagination.value.pageSize,
            });
          } else {
            message.error(data.message);
          }
        });
}

const rowKeyFun=(record:any) => { 
  return record.id;
}

      /**
       * 数据查询
       **/
const handleQuery = (params: any) => {
        loading.value = true;
        // 如果不清空现有数据，则编辑保存重新加载数据后，再点编辑，则列表显示的还是编辑前的数据
        categorys.value = [];
        http.httpGet("/category/all").then((response:any) => {
          console.log(response);
          loading.value = false;
          // const data = response.data;
          console.log(response);
          if (response.success) {
            // categorys.value = data.content.list;

            // // 重置分页按钮
            // pagination.value.current = response.content.iPage.current;
            // pagination.value.total = response.content.iPage.total;
            const treeData=array2tree(response.content,0);
            console.log(treeData);
            // categorys.value=response.content;
            level1.value=treeData;
            // TabCurrent.value= response.content.iPage.current;
            // TabPageSize.value=response.content.iPage.size;
            // TabTotal.value= response.content.iPage.total;
          } else {
            message.error(response.message);
          }
        });
};

interface resType{
  success:boolean,
  message:string,
  data?:any,
  content:{
    total:number,
    pageNum:number,
    list?:Array<object>,
    iPage:{
      current:number,
      page:number,
      size:number,
      total:number,
      records:Array<recordsType>
    }
  }
}

interface recordsType{
  id:number,
  parent:number,
  name:string,
  sort:number
}
      /**
       * 数据查询
       **/
const handleQuery2 = (params: any) => {
        loading.value = true;
        // 如果不清空现有数据，则编辑保存重新加载数据后，再点编辑，则列表显示的还是编辑前的数据
        categorys.value = [];
        http.httpGet("/category/selectByName", {
          params: {
            pageNum: params.page,
            pageSize: params.size,
            name: params.name
          }
        }).then((response:resType) => {
          console.log(response);
          loading.value = false;
          // const data = response.data;
          if (response.success) {
            // categorys.value = data.content.list;

            // // 重置分页按钮
            pagination.value.current = response.content.iPage.current;
            pagination.value.total = response.content.iPage.total;
            categorys.value=response.content.iPage.records;
            TabCurrent.value= response.content.iPage.current;
            TabPageSize.value=response.content.iPage.size;
            TabTotal.value= response.content.iPage.total;
          } else {
            message.error(response.message);
          }
        });
};

const searchHandleData=()=>{
  if(param.value.name){
  handleQuery2({page:pagination.value.current,size:pagination.value.pageSize,
    name:param.value.name})
  }else{
  handleQuery({page:pagination.value.current,size:pagination.value.pageSize,
    name:param.value.name})
  }
}
// pageSize 变化的回调
const onShowSizeChange = (current: number, pageSize: number) => {
  console.log(current,pageSize);
  handleQuery({page:current,size:pageSize,name:''});
};
// 页码或 pageSize 改变的回调
const onPageOrSizeChange=(page:number,pageSize:number)=>{
  handleQuery({page:page,size:pageSize,name:''});
}

      /**
       * 查询所有分类
       **/
const handleQueryCategory = () => {
        // loading.value = true;
        // axios.get("/category/all").then((response) => {
        //   loading.value = false;
        //   const data = response.data;
        //   if (data.success) {
        //     category2s = data.content;
        //     console.log("原始数组：", category2s);

        //     level1.value = [];
        //     // level1.value = Tool.array2Tree(category2s, 0);
        //     console.log("树形结构：", level1.value);

        //     // 加载完分类后，再加载电子书，否则如果分类树加载很慢，则电子书渲染会报错
        //     handleQuery({
        //       page: 1,
        //       size: pagination.value.pageSize,
        //     });
        //   } else {
        //     message.error(data.message);
        //   }
        // });
};

const headImg=(src:string)=>{
  return new URL(src,import.meta.url).href;
}

const headImg2=async (src:string)=>{
  const res=await fetch(src);
  const data=await res.json();
  return data.imageUrl;
}
onMounted(()=>{
  // handleQueryCategory();
  handleQuery({page:1,size:10,name:''});
});
</script>