import { defineStore } from "pinia";
import router from "../router/index";
import {httpAxios} from "../request/http"
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { apiFlag } from "../common/apiCommonVariable";
let base_url='/api';
if(apiFlag===1||apiFlag===3){
  base_url='/api';
}else{
  base_url='';
}
interface openTabsType {
        path: string
        name: string
}

declare let SessionStorage : any;
const USER="USER";
export const useStore = defineStore(
  "v3ZupuAdminToken",
  () => {
    // token
    const token=ref(null);
    // 刷新token
    const refreshToken=ref<string>('');
    const userInfo=ref<any>(SessionStorage.get(USER)||{});
    // 导航栏索引页面
    const activeIndex=ref("首页");
    // 打开的tab页面
    const openTabs=ref<Array<openTabsType>>([]);
    // 所有tab页面
    const alltabList=ref([]);
    // 加载菜单标志位
    const isLoadMenu=ref(false);
    // 路由
    const routers=ref(null);
    // 权限
    const permission=ref(null);
    // 密码加密公钥
    const publickKey=ref('');
    // 是否注册显示HTML代码按钮
    const RegisterShowHtmlFlag=ref(false);
    // token令牌是否过期
    const tokenFlag=ref(true);
    // 存放选中菜单列表
    const menuList=ref<Array<string>>(['/home']);
    // 清空打开的tab页面
    const clearTabAction=()=>{
      openTabs.value=[];
    }
    // 添加tab页面
    const addTabAction=(payload:any) => {
      //  如果不存在才添加
      if (openTabs.value.filter(tab => tab.name === payload.name).length === 0) {
        payload.isClose = payload.name !== "首页";
        openTabs.value.push(payload);
      }
    }

    //  关闭已打开的菜单
    const removeTabAction=(payload:any) => {
      openTabs.value = openTabs.value.filter(tab => tab.name !== payload);
    }

    //  是否拉取用户菜单
    const loadMenuAction=(payload:any)=> {
      isLoadMenu.value = payload;
    }
    //  缓存用户菜单列表
    const routerAction=(payload:any)=> {
      console.log("payload=", payload);
      routers.value = payload;
    }
    //  缓存用户权限
    const permissionAction=(payload:any)=> {
      permission.value = payload;
    }
    //  缓存用户token
    const tokenAction=(payload:any)=> {
      token.value = payload;
    }
    //  当前激活菜单
    const activeIndexAction=(payload:any)=> {
      activeIndex.value = payload;
    }
    // 设置登录的用户名/账号
    const setUserName=(userName:string)=>{
      userInfo.value.userName=userName;
    }
    // 设置登录的账号id
    const setUserId=(id:number)=>{
      userInfo.value.id=id;
    }
    const setUser=(user:any)=>{
      userInfo.value=user;
      SessionStorage.set(USER,user);
    }
    // 设置密码公钥
    const setPublickKey=(publickKey2:string)=>{
      publickKey.value=publickKey2;
    }
    // 设置刷新token
    const setRefreshToken=(refreshToken2:string)=>{
      refreshToken.value=refreshToken2;
    }
    // 设置富文本工具栏是否注册属性
    const setRegisterShowHtml=(flag:boolean)=>{
      RegisterShowHtmlFlag.value=flag;
    }
    // 设置token令牌是否过期
    const setTokenFlag=(flag:boolean)=>{
      tokenFlag.value=flag;
    }
    // 清除缓存
    const resetStore=()=>{
      token.value=(null);
      refreshToken.value=('');
      userInfo.value.userName=('');
      userInfo.value.id=0;
      activeIndex.value=("首页");
      openTabs.value=([]);
      alltabList.value=([]);
      isLoadMenu.value=(false);
      routers.value=(null);

      permission.value=(null);
      publickKey.value=('');
      RegisterShowHtmlFlag.value=(false);
      tokenFlag.value=(false);
      menuList.value=(['/home']);
    }
    const MENUS="MENUS";
    const setMenuList=(menuList2:Array<string>)=>{
      menuList.value=menuList2;
      SessionStorage.set(MENUS,menuList2);
    }
    return {
      token,
      //  刷新token
      refreshToken: refreshToken,
      //  当前登录用户信息
      userInfo: userInfo,
      //  是否已拉取用户菜单
      isLoadMenu,
      //  所有菜单（系统+用户动态授权）
      routers,
      //  权限列表
      permission,
      //  当前激活菜单
      activeIndex,
      //  所有已打开的菜单
      openTabs,
      alltabList,
      publickKey,
      RegisterShowHtmlFlag,
      tokenFlag,
      menuList,
      setMenuList,
      setUser,
      setTokenFlag,
      setRegisterShowHtml,
      setPublickKey,
      setUserId,
      resetStore,
      setRefreshToken,
      setUserName,
      clearTabAction,
      addTabAction,
      removeTabAction,
      loadMenuAction,
      routerAction,
      permissionAction,
      tokenAction,
      activeIndexAction
    };
  },
  { 
    persist:{
    storage:sessionStorage
  }
   }
);
