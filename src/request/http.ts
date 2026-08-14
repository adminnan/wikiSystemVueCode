import axios from 'axios';
import {apiFlag} from '../common/apiCommonVariable';
import { useStore } from '../store';
import { errorMsg } from '../utils/message';
import { getCurrentInstance } from 'vue';
import routers from '../router';
import { refreshTokenApi } from './request';
import { ElMessage } from 'element-plus';


let BASE_URL="/api";
// axios.defaults.baseURL="http://192.168.0.146:8081";
let axiosObj={
  baseURL:apiFlag===1 || apiFlag===3 ? "/api" : "/",
  timeout: 60000, //  请求超时时间（毫秒）
  headers: {
     'Content-Type': 'application/json; charset=utf-8',
     'X-Custom-Header': 'foobar'
   }
};
if(apiFlag===2){
axiosObj={
  baseURL: '/',
  timeout: 60000,
  headers: {
     'Content-Type': 'application/json; charset=utf-8',
     'X-Custom-Header': 'foobar'
   }
};
BASE_URL='/test';
}else if(apiFlag==1||apiFlag==3){
  axiosObj={
  baseURL: '/',
  timeout: 60000,
  headers: {
     'Content-Type': 'application/json; charset=utf-8',
     'X-Custom-Header': 'foobar'
   }
};
BASE_URL='/api';
}else{
  axiosObj={
  baseURL: '/api',
  timeout: 60000,
  headers: {
     'Content-Type': 'application/json; charset=utf-8',
     'X-Custom-Header': 'foobar'
   }
};
BASE_URL='/api';
}
let htp=axios.create(axiosObj);
function httpGet(url:string,config?:Object):any {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if(config){
        htp.get(BASE_URL+url,config).then((res:any) => {
          resolve(res.data);
        }).catch((err:any) => {
          reject(err);
        });
      }else{
        htp.get(BASE_URL+url).then((res:any) => {
          resolve(res.data);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }else{
      if(config){
      htp.get(BASE_URL+url,config).then((res:any) => {
        resolve(res.data);
      }).catch((err:any) => {
        reject(err);
      });
      }else{
        htp.get(BASE_URL+url).then((res:any) => {
          resolve(res.data);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }
  });
}

function httpPost(url:string, data:Object):any {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if (data) {
        htp.post(BASE_URL+url, data).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          // if(err.request.responseURL.indexOf("/login")>=0&&err.response.status===401){
          //   alert("输入的账户信息有问题，请检查是否有误");
          // }
          reject(err);
        });
      } else {
        htp.post(BASE_URL+url).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }else{
      if (data) {
      htp.post(BASE_URL+url, data).then((res:any) => {
        resolve(res);
      }).catch((err:any) => {
        if(err.request.responseURL.indexOf("/login")>=0&&err.response.status===401){
          alert("输入的账户信息有问题，请检查是否有误");
        }
        reject(err);
      });
      } else {
        htp.post(BASE_URL+url).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }
  });
}


function httpPut(url:string, data:Object):any {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if (data) {
        htp.put(BASE_URL+url, data).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      } else {
        htp.put(BASE_URL+url).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }else{
      if (data) {
      htp.put(BASE_URL+url, data).then((res:any) => {
        resolve(res);
      }).catch((err:any) => {
        reject(err);
      });
      } else {
        htp.put(BASE_URL+url).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }
  });
}

function httpDelete(url:string):any {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      htp.delete(BASE_URL+url).then((res:any) => {
        resolve(url);
      }).catch((err:any) => {
        reject(err);
      });
    }else{
      htp.delete(BASE_URL+url).then((res:any) => {
        resolve(url);
      }).catch((err:any) => {
        reject(err);
      });
    }
  });
}

function httpAxios(obj:axiosType):any {
  return new Promise((resolve, reject) => {
    const store=useStore();
    let Authorization=store.token;
    if(apiFlag===2){
      if(obj){
        // if(Authorization){
        //   if(obj.headers&&obj.headers['Content-Type']){
        //     obj.headers.Authorization='Bearer '+Authorization;
        //   }else{
        //     obj.headers={
        //       'Content-Type': 'application/json; charset=utf-8',
        //       Authorization:'Bearer '+Authorization
        //       //  tokenHead: 'Bearer '
        //     };
        //   }
        // }
        obj.url=BASE_URL+obj.url;
        htp(obj).then((res:any) => {
          resolve(res);
        }).catch((err:any) => {
          reject(err);
        });
      }
    }else{
      if(obj){
        // if(Authorization){
        //   if(obj.headers&&obj.headers['Content-Type']){
        //     obj.headers.Authorization='Bearer '+Authorization;
        //   }else{
        //     obj.headers={
        //       'Content-Type': 'application/json; charset=utf-8',
        //       Authorization:'Bearer '+Authorization
        //       //  tokenHead: 'Bearer '
        //     };
        //   }
        // }
      obj.url=BASE_URL+obj.url;
      htp(obj).then((res:any) => {
        resolve(res);
      }).catch((err:any) => {
        reject(err);
      });
      }
    }
  });
}
interface axiosType{
  url:string,
  data:any,
  headers:any,
  method:string
}
//  request拦截器
htp.interceptors.request.use(
  (config:any) => {
    const store = useStore();
    console.log(config);
      // config.headers["Authorization"] = "Bearer " + store.userInfo.token;
      config.headers["token"] = "" + store.userInfo.token;
    //  如果已登录
    // if (store.userInfo&&store.userInfo.token) {
    //   //  在请求头添加token
    //   config.headers["Authorization"] = "Bearer " + store.userInfo.token;
    // }else if(!store.tokenFlag&&store.refreshToken){
    //   // config.headers["Authorization"] = "Bearer " + store.refreshToken;
    // }
    //  统一请求类型json
    config.headers['Content-Type'] = 'application/json'
    return config;
  },
  (error:any) => {
    return Promise.reject(error);
  }
);

//  response拦截器
htp.interceptors.response.use(
  (response:any) => {
    //  请求成功，直接返回数据
    return response;
  },
  async (error:any) => {
    
    const store = useStore();
    if (!error.response) {
      errorMsg(error.message);
    } else {
      //  请求返回码
      let code;
      if (error.response) {
        code = error.response.status;
      }
      //  请求返回错误
      const data = error.response.data;
      if (code) {
        //  如果是未授权
        if (code === 401) {
          // errorMsg("登录超时，请重新登录");
          // console.log(getCurrentInstance());
          // const router=getCurrentInstance().appContext.config.globalProperties.$router;
          // store.resetStore();
          // routers.replace({
          //       path: '/login',
          //       query: {redirect:  routers.currentRoute.value.fullPath}
          // });
          routers.replace({
                path: '/home',
                query: {redirect:  routers.currentRoute.value.fullPath}
          });
          // return againRequest(error);
          //  如果是没有权限
        } else if (code === 403) {
          // const router=getCurrentInstance().appContext.config.globalProperties.$router;
          //  直接跳转至401页面
          store.resetStore();
          routers.replace({ path: "/401" });
          //  如果是服务器异常或其他异常
        } else {
          //  如果存在异常信息，显示异常信息
          if (data&&data.detail) {
            errorMsg(data.detail);
          }else if(data&&data.msg){
            errorMsg(data.msg);
          }
        }
      } else {
        errorMsg("接口请求失败");
      }
    }
    return Promise.reject(error);
  }
);


/**
 * 重新请求
 * @param error
 * @returns {Promise<void>}
 */
async function againRequest(error:any){
    const store = useStore()
    await refreshToken()
    const config = error.response.config
    config.headers['Authorization'] = 'Bearer ' + store.token
    const res = await htp(config);
    return res;
}

async function refreshToken(){
          const store = useStore()
          store.setTokenFlag(false);
          const res=await refreshTokenApi();
          console.log(res);
          if(res.success){
            const newToken=res.data;
            if(newToken){
              store.tokenAction(newToken);
              store.setTokenFlag(true);
            }
          }else{
            if(typeof res.msg=='string'){
                        ElMessage.error(res.msg);
            }else if(typeof res.data=='string'){
                        ElMessage.error(res.data);
            }else{
                ElMessage.error('刷新令牌失败，请重新登录');
            }
          }
}

export {
  httpGet,
  httpPost,
  httpPut,
  httpDelete,
  httpAxios
};
const http = {
  httpGet,
  httpPost,
  httpPut,
  httpDelete,
  httpAxios
};
export default http;
