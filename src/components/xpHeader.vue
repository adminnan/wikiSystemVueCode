<template>
    <a-layout-header class="header" style="display: flex;justify-content: space-between;">
    <div class="logo">加瓦知识库</div>
    <div style="margin-right: 488px;">
      <a-menu
        v-model:selectedKeys="selectedKeys1"
        theme="dark"
        mode="horizontal"
        :style="{ lineHeight: '64px',width:'580px' }"
        @click="clickMenuItem"
      >
        <a-menu-item key="/home">
          <router-link to="/">首页</router-link>
        </a-menu-item>
        <a-menu-item key="/admin/user" :style="user.id? {} : {display:'none'}">
          <router-link to="/admin/user">用户管理</router-link>
        </a-menu-item>
        <a-menu-item key="/admin/ebook" :style="user.id? {} : {display:'none'}">
          <router-link to="/admin/ebook">电子书管理</router-link>
        </a-menu-item>
      <a-menu-item key="/admin/category" :style="user.id? {} : {display:'none'}">
        <router-link to="/admin/category">分类管理</router-link>
      </a-menu-item>
        <a-menu-item key="/about">
          <router-link to="/about">关于我们</router-link>
        </a-menu-item>
        <a-menu-item key="/aliyun">
          <router-link to="/aliyun">阿里云优惠</router-link>
        </a-menu-item>
      </a-menu>
    </div>
      <div>
      <a class="login-menu" v-show="user.id">
        <span>您好：{{user.name}}</span>
      </a>
      <a-popconfirm
          title="确认退出登录吗?"
          ok-text="确认"
          cancel-text="取消"
          @confirm="logOutLogin()"
          >
        <a class="login-menu" v-show="user.id">
          <span>退出登录</span>
        </a>
      </a-popconfirm>
      <a class="login-menu" v-show="!user.id" @click="showLoginModal">
        <span>登录</span>
      </a>
      </div>
      <a-modal
      title="登录"
      v-model:open="loginModalVisible"
      :confirm-loading="loginModalLoading"
      @ok="login"
    >
      <a-form :model="loginUser" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
        <a-form-item label="登录名">
          <a-input v-model:value="loginUser.loginName" />
        </a-form-item>
        <a-form-item label="密码">
          <a-input-password v-model:value="loginUser.password"  />
        </a-form-item>
      </a-form>
    </a-modal>
    </a-layout-header>
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, ref } from 'vue';
import {useStore} from "../store";
import axios from 'axios';
declare let hexMd5: any;
declare let KEY: any;
import {message} from "ant-design-vue";

export default defineComponent({
    name:'xpHeader',
    setup(){
        const selectedKeys1 = ref<string[]>(['/home']);
        const store=useStore();
      // 登录后保存
        const user = computed<any>(()=>store.userInfo);
        const loginModalVisible=ref(false);
        const loginModalLoading=ref(false);
        const showLoginModal=()=>{
          // loginModalLoading.value=true;
          loginModalVisible.value=true;
          console.log();
        };
        // 登录
        const login=async ()=>{
          loginUser.value.password=hexMd5(loginUser.value.password+KEY);
          loginModalLoading.value=true;
          const res=await axios.post("/user/login",loginUser.value);
          // const res=await axios.post("http://192.168.0.23:8880/user/login",loginUser.value);
          console.log(res);
          if(res.data.success){
            loginModalLoading.value=false;
            loginModalVisible.value=false;
            store.setUser(res.data.content);
          }else{
            message.error(res.data.message);
            loginModalLoading.value=false;
          }
        };
        // 登录
        const logOutLogin=async ()=>{
          const res=await axios.get("/user/logout/"+user.value.token);
          console.log(res);
          if(res.data.success){
            message.success("退出登录成功");
            store.setUser({});
          }else{
            message.error(res.data.message);
          }
        };
        const loginUser=ref({
          loginName:"test2",
          password:"test123"
        });
        const clickMenuItem=({ item, key, keyPath, domEvent }
        :{item:any,key:any, keyPath:Array<string>, domEvent:any})=>{
          selectedKeys1.value=keyPath;
          store.setMenuList(keyPath);
        }
        onMounted(()=>{
          const menuListStr=sessionStorage.getItem("MENUS");
          const menuList=menuListStr?JSON.parse(menuListStr):['/home'];
          selectedKeys1.value=menuList||['/home'];
        });
        return {
            selectedKeys1:selectedKeys1,
            user,
            showLoginModal,
            loginModalVisible,
            loginModalLoading,
            login,
            loginUser,
            logOutLogin,
            clickMenuItem
        }
    }
})
</script>
<style scoped>

  .logo {
    width: 120px;
    height: 31px;
    /*background: rgba(255, 255, 255, 0.2);*/
    /*margin: 16px 28px 16px 0;*/
    float: left;
    color: white;
    font-size: 18px;
  }
  .login-menu {
    /* float: left; */
    color: white;
    padding-left: 10px;
  }
</style>