import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import router from './router'
import { createPinia } from "pinia";
// import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
// import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import jqueryPlugin from './plugins/jquery'
import piniaPluginPersistedstate  from 'pinia-plugin-persistedstate'
// import zhCn from 'element-plus/es/locale/lang/zh-cn';
import loginout from './checkLogin/auto_loginout';
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/reset.css';
import * as Icons from "@ant-design/icons-vue";
import axios from 'axios';
import { ElMessage } from 'element-plus';
    // 

/**
 * 
    "dev-dev": "vite server --mode dev",
    "dev-pro": "vite server --mode prod",
 *     'plugin:vue/vue3-essential',
    '@vue/standard'
    
    // "eslint-plugin-vue": "^8.0.3"
    
    // "lint": "vue-cli-service lint"
 */
axios.defaults.baseURL='http://localhost:8880';

/**
 * axios拦截器
 */
axios.interceptors.request.use(function (config) {
  return config;
}, error => {
  return Promise.reject(error);
});
axios.interceptors.response.use(function (response) {
  return response;
}, error => {
  return Promise.reject(error);
});
const pinia=createPinia();
const app=createApp(App);
// const components=Object.entries(ElementPlusIconsVue);
// for(let i=0;i<components.length;i++){
//    app.component(components[i][0],components[i][1]);
// }
// .use(ElementPlus,{locale:zhCn})
app.use(pinia.use(piniaPluginPersistedstate)).use(router).use(Antd)
.use(jqueryPlugin).use(loginout).mount('#app');

// 全局使用图标
const icons: any = Icons;
for (const i in icons) {
  app.component(i, icons[i]);
}
