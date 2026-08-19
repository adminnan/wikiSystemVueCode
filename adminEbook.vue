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
        <!--  :columns="columns" -->
      <a-table
       
        :row-key="rowKeyFun"
        :data-source="ebooks"
        :pagination="false"
        :loading="loading"
        @change="handleTableChange"
      >
      <a-table-column key="cover" title="Tags" data-index="cover">
        <template #default="{ text: cover }">
          <a-image v-if="cover" :src="headImg(cover)" alt="avatar"></a-image>
        </template>
      </a-table-column>
      <a-table-column key="name" title="分类1" data-index="name">
      </a-table-column>
      <a-table-column key="category1Id" title="分类1" data-index="category1Id">
      </a-table-column>
      <a-table-column key="category2Id" title="分类2" data-index="category2Id">
      </a-table-column>
      <a-table-column key="docCount" title="文档数" data-index="docCount">
      </a-table-column>
      <a-table-column key="viewCount" title="阅读数" data-index="viewCount">
      </a-table-column>
      <a-table-column key="voteCount" title="点赞数" data-index="voteCount">
      </a-table-column>
        <!-- <template #category="{  record }">
          <span>{{ getCategoryName(record.category1Id) }} / {{ getCategoryName(record.category2Id) }}</span>
        </template> -->
        
        <!-- record -->
        <a-table-column key="action" title="Action">
          <template #default="{record}">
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
      </a-table-column>
                  <!-- <a-image v-if="record.cover" :src="headImg2(record.cover)" alt="avatar"></a-image> -->
              <!-- <a-button type="primary" danger @click="handleDelete(record.id)">
                删除
              </a-button> -->
                  <!-- <template #bodyCell="{ column,record  }">
          <template v-if="column.key=='name'">

            <span>1111</span>
          </template>
          <template  v-else-if="column.key == 'action'">
            <a-space size="small">
              <a-button type="primary" @click="edit(record)">
                  编辑
              </a-button>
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
        </template> -->
      </a-table>
      <a-pagination v-model:current="TabCurrent" v-model:page-size="TabPageSize"
         :total="TabTotal" show-less-items @showSizeChange="onShowSizeChange"
         :page-size-options="pageSizeOptions" />
        </a-layout-content>
      </a-layout>
    </a-layout>
  <a-modal
    title="电子书表单"
    v-model:open="modalVisible"
    :confirm-loading="modalLoading"
    @ok="handleModalOk"
  >
    <a-form :model="ebook" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
      <a-form-item label="封面">
        <a-input v-model:value="ebook.cover" />
        <a-upload
                v-model:file-list="fileList"
                name="avatar"
                list-type="picture-card"
                class="avatar-uploader"
                :show-upload-list="false"
                :action="SERVER + '/category/upload/avatar'"
                :before-upload="beforeUpload"
                @change="handleChange"
        >
          <img v-if="imageUrl" :src="imageUrl" alt="avatar" />
          <div v-else>
            <loading-outlined v-if="coverLoading"></loading-outlined>
            <plus-outlined v-else></plus-outlined>
            <div class="ant-upload-text">Upload</div>
          </div>
        </a-upload>
      </a-form-item>
      <a-form-item label="名称">
        <a-input v-model:value="ebook.name" />
      </a-form-item>
      <a-form-item label="分类">
        <a-cascader 
        v-model:value="categoryIds" :options="level1" placeholder="Please select"
        :field-names="{label:'name',value:'id',children:'children'}"
         />
      </a-form-item>
      <a-form-item label="描述">
        <a-input v-model:value="ebook.description" type="textarea" />
      </a-form-item>
    </a-form>
  </a-modal>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { StarOutlined, LikeOutlined, MessageOutlined } from '@ant-design/icons-vue';
import axios from 'axios';
import { message } from 'ant-design-vue';
import http from '../../request/http';
import { array2tree } from '../../utils/Tool';

const selectedKeys1 = ref<string[]>(['2']);
const selectedKeys2 = ref<string[]>(['1']);
const openKeys = ref<string[]>(['sub1']);
const ebooks=ref<Array<any>>([]);

const columns = [
        {
          title: '封面',
          key:'cover',
          dataIndex: 'cover'
        },
        {
          title: '名称',
          dataIndex: 'name'
        },
        {
          title: '分类1',
          dataIndex:'category1Id'
        },
        {
          title: '分类2',
          dataIndex:'category2Id'
        },
        {
          title: '文档数',
          dataIndex: 'docCount'
        },
        {
          title: '阅读数',
          dataIndex: 'viewCount'
        },
        {
          title: '点赞数',
          dataIndex: 'voteCount'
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
const ebook = ref<any>({});
const modalVisible = ref(false);
const modalLoading = ref(false);
let categorys: any;
const param = ref({
  name:''
});
const level1 =  ref();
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
        categorys.forEach((item: any) => {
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

          ebook.value.cover = SERVER + "/file/" + info.file.name;
        }
        if (info.file.status === 'error') {
          coverLoading.value = false;
          message.error('upload error');
        }
  };


const handleModalOk = () => {
        modalLoading.value = true;
        ebook.value.category1Id = categoryIds.value[0];
        ebook.value.category2Id = categoryIds.value[1];
        http.httpPost("/ebook/save", ebook.value).then((response:any) => {
          modalLoading.value = false;
          // data = commonResp
          const data = response.data; 
          if (data.success) {
            modalVisible.value = false;

            // 重新加载列表
            handleQuery({
              page: pagination.value.current,
              size: pagination.value.pageSize,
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
        ebook.value = {...record};
        categoryIds.value = [ebook.value.category1Id, ebook.value.category2Id]
};

      /**
       * 新增
       */
const add = (record: any) => {
        modalVisible.value = true;
        ebook.value = {};
        categoryIds.value = [];
};
// 删除
const handleDelete = async (id: number) => {

    const data={id:id};
    const res=await axios.post('/ebook/deleteEbookById',data);
    if(res.data.success){
      message.success('操作成功');
      handleQuery({page:pagination.value.current,size:pagination.value.pageSize});
    }else{
      message.error('操作失败');
    }
};
// 删除信息2
const handleDelete2 = async (id: number) => {
    const data={id:id};
    const res=await axios.get('/ebook/deleteById',{params:{id:id}});
    if(res.data.success){
      message.success('操作成功');
      handleQuery({page:pagination.value.current,size:pagination.value.pageSize});
    }else{
      message.error('操作失败');
    }
};


const handleDeleteTest11 = (id: number) => {
        axios.delete("/ebook/deleteEbookById/",).then((response) => {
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
        ebooks.value = [];
        http.httpGet("/ebook/list", {
          params: {
            pageNum: params.page,
            pageSize: params.size,
            name: params.name
          }
        }).then((response:any) => {
          console.log(response);
          loading.value = false;
          const data = response.data;
          if (response.success) {
            // ebooks.value = data.content.list;

            // // 重置分页按钮
            pagination.value.current = response.content.iPage.current;
            pagination.value.total = response.content.iPage.total;
            ebooks.value=response.content.iPage.records;
            TabCurrent.value= response.content.iPage.current;
            TabPageSize.value=response.content.iPage.size;
            TabTotal.value= response.content.iPage.total;
          } else {
            message.error(data.message);
          }
        });
};


      /**
       * 数据查询
       **/
const handleQuery2 = (params: any) => {
        loading.value = true;
        // 如果不清空现有数据，则编辑保存重新加载数据后，再点编辑，则列表显示的还是编辑前的数据
        ebooks.value = [];
        http.httpGet("/ebook/selectByName", {
          params: {
            pageNum: params.page,
            pageSize: params.size,
            name: params.name
          }
        }).then((response:any) => {
          console.log(response);
          loading.value = false;
          const data = response.data;
          if (data.success) {
            // ebooks.value = data.content.list;

            // // 重置分页按钮
            pagination.value.current = data.content.iPage.current;
            pagination.value.total = data.content.iPage.total;
            ebooks.value=data.content.iPage.records;
            TabCurrent.value= data.content.iPage.current;
            TabPageSize.value=data.content.iPage.size;
            TabTotal.value= data.content.iPage.total;
          } else {
            message.error(data.message);
          }
        });
};


      /**
       * 数据查询
       **/
const getCategoryList = () => {
        loading.value = true;
        // 如果不清空现有数据，则编辑保存重新加载数据后，再点编辑，则列表显示的还是编辑前的数据
        // categorys.value = [];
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

const searchHandleData=()=>{
  handleQuery2({page:pagination.value.current,size:pagination.value.pageSize,
    name:param.value.name})
}

const onShowSizeChange = (current: number, pageSize: number) => {
  console.log(current,pageSize);
  handleQuery({page:current,size:pageSize,name:''});
};


      /**
       * 查询所有分类
       **/
const handleQueryCategory = () => {
        // loading.value = true;
        // axios.get("/category/all").then((response) => {
        //   loading.value = false;
        //   const data = response.data;
        //   if (data.success) {
        //     categorys = data.content;
        //     console.log("原始数组：", categorys);

        //     level1.value = [];
        //     // level1.value = Tool.array2Tree(categorys, 0);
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
onMounted(async ()=>{
  // handleQueryCategory();
  await handleQuery({page:1,size:10,name:''});
  await getCategoryList();
});
</script>