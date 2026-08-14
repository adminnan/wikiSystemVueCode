<template>
    <div>
    <a-form :model="ebook" :label-col="{ span: 8 }" :wrapper-col="{ span: 16 }">
      <a-form-item label="封面">
        <a-input v-model:value="ebook.cover" style="width: 200px;" />
      </a-form-item>
      <a-form-item label="名称">
        <a-input v-model:value="ebook.name" style="width: 200px;" />
      </a-form-item>
      <a-form-item label="分类">
        <!-- <a-cascader
          v-model:value="categoryIds"
          :field-names="{ label: 'name', value: 'id', children: 'children' }"
          :options="level1"
        /> -->
      </a-form-item>
      <a-form-item label="描述">
        <a-input type="text" v-model:value="ebook.description" style="width: 200px;" />
      </a-form-item>
      <a-form-item label="文档数">
        <a-input type="number" v-model:value="ebook.docCount" style="width: 200px;" />
      </a-form-item>
      <a-form-item label="阅读数">
        <a-input type="number" v-model:value="ebook.viewCount" style="width: 200px;" />
      </a-form-item>
      <a-form-item label="点赞数">
        <a-input type="number" v-model:value="ebook.voteCount" style="width: 200px;" />
      </a-form-item>
      <el-form-item :wrapper-col="{ offset: 8, span: 16 }">
        <a-button type="primary" @click="submitEbook">提交</a-button>
      </el-form-item>
    </a-form>
    </div>
</template>
<script lang="ts" setup>
import axios from 'axios';
import { ref } from 'vue';
import { message } from "ant-design-vue";

const ebook=ref<any>({
  docCount:0,
  viewCount:0,
  voteCount:0
});
const submitEbook=async ()=>{
    const res=await axios.post("/ebook/save",ebook.value);
    if(res.data.success){
        message.success('操作成功');
    }else{
      message.error('操作失败');
    }
}
</script>
<style scoped>

</style>