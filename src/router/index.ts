import { createRouter, createWebHashHistory } from "vue-router";
import { useStore } from "../store";
import { warningMsg } from "../utils/message";


export const routerMap = [{
  path: '/',
  redirect: '/home'
},
// {
//   path: '/login',
//   name: 'Login',
//   meta:{title:'我的陆氏族人-后台登录'},
//   component: () => import('../views/login.vue')
// },
{
  path: '/home',
  name: 'Home',
  meta:{title:'首页'},
  component: () => import('../views/home.vue')
},
{
  path:"/404",
  name:"404",
  meta:{title:"404"},
  component:()=>import("../views/err/404.vue")
},
{
  path:"/401",
  name:"401",
  meta:{title:"401"},
  component:()=>import("../views/err/401.vue")
},
{
  path: '/admin/ebook',
  name: 'adminEbook',
  meta:{title:'电子书管理',loginRequire:true},
  component: () => import('../views/admin/adminEbook.vue')
},
{
  path: '/admin/insertEbook',
  name: 'insertEbook',
  meta:{title:'新增电子书',loginRequire:true},
  component: () => import('../views/admin/adminInsertEbook.vue')
},
{
  path: '/admin/category',
  name: 'adminCategory',
  meta:{title:'分类管理',loginRequire:true},
  component: () => import('../views/admin/adminCategory.vue')
},
{
  path: '/admin/user',
  name: 'adminUser',
  meta:{title:'用户信息管理',loginRequire:true},
  component: () => import('../views/admin/adminUser.vue')
},
{
  path: '/about',
  name: 'About',
  meta:{title:'关于我们'},
  component: () => import('../views/about.vue')
},
// {
//   path:'/login',
//   name:'login',
//   meta:{
//     title:'登录'
//   },
//   component:()=>import("../views/login.vue")
// }
];
//  创建路由
const routers = createRouter({
  history: createWebHashHistory(),
  routes: routerMap,
});
// 全局配置
routers.beforeEach((to, from, next) => {
  const store = useStore();
  if (to.meta.loginRequire) {
    if (store.userInfo.name) {
      // 需要登录后查看的页面判断user是否登录
      next();
    } else {
      warningMsg("您还没有登录，请先登录系统");
      next("/");
    }
  } else {
    const find = routers.getRoutes().find((item) => item.path === to.path);
    console.log(to.path,find,routers.getRoutes());
    if (find) {
      next();
    } else {
      next({ path: "/404" });
    }
  }

  // 数组中的some可以用来判断当前数据是否符合特定条件（比如数组中的元素是否至少一个对象有登录要求属性并且参数值为true）
  // if(to.matched.some(function(item){
  //   console.log(item,"是否需要登录校验：",item.meta.loginRequire);
  //   return item.meta.loginRequire;
  // })){
  //   const loginUser=store.userInfo;
  //   if(!loginUser.name){
  //     next('/');
  //   }else{
  //     next();
  //   }
  // }else{
  //   next();
  // }
});
routers.afterEach((to, from) => {
  /* 路由发生变化修改页面title */
  const title = to.meta.title as string;
  if (title) {
    document.title = title;
  }
});
export default routers;
