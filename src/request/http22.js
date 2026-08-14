import axios from 'axios';
import {apiFlag} from '../common/apiCommonVariable';
import { useStore } from '../store';
import { errorMsg } from '../utils/message';
import routers from '../router';
let BASE_URL="/";
// axios.defaults.baseURL="http://192.168.0.146:8081";
let axiosObj={
  baseURL:apiFlag===1||apiFlag===3 ? "/api" : "/",
  timeout: 60000, //  请求超时时间（毫秒）
  headers: {
     'Content-Type': 'application/json; charset=utf-8'
   }
};
if(apiFlag===2){
axiosObj={
  baseURL: '/',
  headers: {
     'Content-Type': 'application/json; charset=utf-8'
   }
};
BASE_URL='/test';
}else{
  axiosObj={
  baseURL: '/api',
  headers: {
     'Content-Type': 'application/json; charset=utf-8'
   }
};
BASE_URL='/api';
}
let htp=axios.create(axiosObj);
function httpGet(url,data) {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if(data){
        htp.get(BASE_URL+url,data).then(res => {
          resolve(res.data);
        }).catch(err => {
          reject(err);
        });
      }else{
        htp.get(BASE_URL+url).then(res => {
          resolve(res.data);
        }).catch(err => {
          reject(err);
        });
      }
    }else{
      if(data){
      htp.get(BASE_URL+url,data).then(res => {
        resolve(res.data);
      }).catch(err => {
        reject(err);
      });
      }else{
        htp.get(BASE_URL+url).then(res => {
          resolve(res.data);
        }).catch(err => {
          reject(err);
        });
      }
    }
  });
}

function httpPost(url, data) {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if (data) {
        htp.post(BASE_URL+url, data).then(res => {
          resolve(res);
        }).catch(err => {
          if(err.request.responseURL.indexOf("/login")>=0&&err.response.status===401){
            alert("输入的账户信息有问题，请检查是否有误");
          }
          reject(err);
        });
      } else {
        htp.post(BASE_URL+url).then(res => {
          resolve(res);
        }).catch(err => {
          reject(err);
        });
      }
    }else{
      if (data) {
      htp.post(BASE_URL+url, data).then(res => {
        resolve(res);
      }).catch(err => {
        if(err.request.responseURL.indexOf("/login")>=0&&err.response.status===401){
          alert("输入的账户信息有问题，请检查是否有误");
        }
        reject(err);
      });
      } else {
        htp.post(BASE_URL+url).then(res => {
          resolve(res);
        }).catch(err => {
          reject(err);
        });
      }
    }
  });
}

function httpPut(url, data) {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      if (data) {
        htp.put(BASE_URL+url, data).then(res => {
          resolve(res);
        }).catch(err => {
          reject(err);
        });
      } else {
        htp.put(BASE_URL+url).then(res => {
          resolve(res);
        }).catch(err => {
          reject(err);
        });
      }
    }else{
      if (data) {
      htp.put(BASE_URL+url, data).then(res => {
        resolve(res);
      }).catch(err => {
        reject(err);
      });
      } else {
        htp.put(BASE_URL+url).then(res => {
          resolve(res);
        }).catch(err => {
          reject(err);
        });
      }
    }
  });
}

function httpDelete(url) {
  return new Promise((resolve, reject) => {
    if(apiFlag===2){
      htp.delete(BASE_URL+url).then(res => {
        resolve(url);
      }).catch(err => {
        reject(err);
      });
    }else{
      htp.delete(BASE_URL+url).then(res => {
        resolve(url);
      }).catch(err => {
        reject(err);
      });
    }
  });
}

function httpAxios(obj) {
  return new Promise((resolve, reject) => {
    const store=useStore();
    let Authorization=store.Authorization;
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
        htp(obj).then(res => {
          resolve(res);
        }).catch(err => {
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
      htp(obj).then(res => {
        resolve(res);
      }).catch(err => {
        reject(err);
      });
      }
    }
  });
}

//  request拦截器
htp.interceptors.request.use(
  (config) => {
    const store = useStore();
    //  如果已登录
    if (store.Authorization) {
      //  在请求头添加token
      config.headers["Authorization"] = "Bearer " + store.token;
    }
    //  统一请求类型json
    // config.headers['Content-Type'] = 'application/json'
    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

//  response拦截器
htp.interceptors.response.use(
  (response) => {
    //  请求成功，直接返回数据
    return response;
  },
  async (error) => {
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
          errorMsg("登录超时，请重新登录");
          routers.replace({
                path: '/login',
                query: {redirect:  routers.currentRoute.value.fullPath}
          });
          //  如果是没有权限
        } else if (code === 403) {
          //  直接跳转至401页面
          routers.replace({ path: "/401" });
          //  如果是服务器异常或其他异常
        } else {
          //  如果存在异常信息，显示异常信息
          if (data) {
            errorMsg(data.detail);
          }
        }
      } else {
        errorMsg("接口请求失败");
      }
    }
    return Promise.reject(error);
  }
);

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
