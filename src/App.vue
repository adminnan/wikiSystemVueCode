
<template>
  <a-layout>
      <xp-header></xp-header>
      <router-view></router-view>
      <xp-footer></xp-footer>
  </a-layout>
</template>

<script setup lang="ts">
// import $ from 'jquery';
import { nextTick, provide, ref, onMounted } from "vue";
import { UserOutlined, LaptopOutlined, NotificationOutlined } from '@ant-design/icons-vue';
import xpHeader from "./components/xpHeader.vue";
import xpFooter from "./components/xpFooter.vue";
const isRouterAlive = ref(true);
provide("reload", () => {
  isRouterAlive.value = false;
  nextTick(() => {
    isRouterAlive.value = true;
  });
});

const selectedKeys1 = ref<string[]>(['2']);
const selectedKeys2 = ref<string[]>(['1']);
const openKeys = ref<string[]>(['sub1']);
</script>
<style scoped>
/* #app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #666;
}
::-webkit-scrollbar {
  width:15px;
  height:15px;
}
::-webkit-scrollbar-thumb {
  background-color: #CDCDCD;
}
::-webkit-scrollbar-track {
  background-color: #f0f0f0;
} */


#components-layout-demo-top-side-2 .logo {
  float: left;
  width: 120px;
  height: 31px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.3);
}

.ant-row-rtl #components-layout-demo-top-side-2 .logo {
  float: right;
  margin: 16px 0 16px 24px;
}

.site-layout-background {
  background: #fff;
}
</style>
