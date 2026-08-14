import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {apiFlag} from "./src/common/apiCommonVariable";
import dns from 'dns';

// https://vite.dev/config/

dns.setDefaultResultOrder('verbatim');
let defaultExportConfig=defineConfig({
  plugins: [vue()],
  server:{
      port: 5173,
      https: false,// https开启
      host: '0.0.0.0',// ip
      target: 'node',
      httpOnly: false,
      cors:true,
      server:{
        proxy:{
              '/api':{
                        // target:'http://120.77.250.220:8080',
                        // target:'https://jbt.zy1dt.com/',
                        target:'http://192.168.0.23:8086',
                        // target:'https://www.zy1dt.com/',
                        // target:'http://localhost:8080',
                        // target:'http://27.132.109.30:8081',
                        // target:'http://192.168.7.64:8081',
                          // target:'http://192.168.0.11:8080',
                        // target:"http://192.168.0.101:8080",
                        // target:"http://127.0.0.1:8080",
                    changeOrigin: true,
                    rewrite:(path) => path.replace(/^\/api/, ''),
          }
        }
      },
  }
})
if(apiFlag==1){
  defaultExportConfig=defineConfig({
  plugins: [vue()],
  server:{
      port: 5173,
      https: false,// https开启
      host: '0.0.0.0',// ip
      target: 'node',
      httpOnly: false,
      cors:true,
      proxy:{
           '/api':{
                    // target:'http://120.77.250.220:8080',
                    // target:'https://jbt.zy1dt.com/',
                    target:'https://admin.zy1dt.cn/',
                    // target:'http://localhost:8080',
                    // target:'http://27.132.109.30:8081',
                    // target:'http://192.168.7.64:8081',
                      // target:'http://192.168.0.11:8080',
                    // target:"http://192.168.0.101:8080",
                    // target:"http://127.0.0.1:8080",
                 changeOrigin: true,
                 secure:false,
                //  关闭ssl证书验证
                 rewrite:(path) => path.replace(/^\/api/, ''),
      }
    }
  },
})
}else if(apiFlag==3){
  defaultExportConfig=defineConfig({
  plugins: [vue()],
  server:{
      port: 5173,
      https: false,// https开启
      host: '0.0.0.0',// ip
      target: 'node',
      httpOnly: false,
      cors:true,
      proxy:{
           '/api':{
                    // target:'http://120.77.250.220:8080',
                    // target:'https://jbt.zy1dt.com/',
                    target:'http://119.23.153.13:8086',
                    // target:'http://localhost:8080',
                    // target:'http://27.132.109.30:8081',
                    // target:'http://192.168.7.64:8081',
                      // target:'http://192.168.0.11:8080',
                    // target:"http://192.168.0.101:8080",
                    // target:"http://127.0.0.1:8080",
                 changeOrigin: true,
                 rewrite:(path) => path.replace(/^\/api/, ''),
      }
    }
  },
})
}else if(apiFlag==2){
  defaultExportConfig=defineConfig({
  plugins: [vue()],
  server:{
      port: 5173,
      https: false,// https开启
      // ip
      host: '0.0.0.0',
      target: 'node',
      httpOnly: false,
      cors:true,
      proxy:{
              '/test':{
                        // target:'http://120.77.250.220:8080',
                        // target:'https://jbt.zy1dt.com/',
                        // target:'http://192.168.0.23:8086',
                        target:'http://localhost:8880',
                        // target:'http://192.168.0.23:8880',
                        // target:'https://www.zy1dt.com/',
                        // target:'http://localhost:8080',
                        // target:'http://27.132.109.30:8081',
                        // target:'http://192.168.7.64:8081',
                          // target:'http://192.168.0.11:8080',
                        // target:"http://192.168.0.101:8080",
                        // target:"http://127.0.0.1:8080",
                    changeOrigin: true,
                    rewrite:(path) => path.replace(/^\/test/, ''),
          }
        }
  },
})
}else{
  defaultExportConfig=defineConfig({
  plugins: [vue()],
  server:{
      port: 5173,
      https: false,// https开启
      host: '0.0.0.0',// ip
      target: 'node',
      httpOnly: false,
      cors:true,
      proxy:{
           '/api':{
                    // target:'http://120.77.250.220:8080',
                    // target:'https://jbt.zy1dt.com/',
                    target:'https://admin.zy1dt.cn/',
                    // target:'http://localhost:8080',
                    // target:'http://27.132.109.30:8081',
                    // target:'http://192.168.7.64:8081',
                      // target:'http://192.168.0.11:8080',
                    // target:"http://192.168.0.101:8080",
                    // target:"http://127.0.0.1:8080",
                 changeOrigin: true,
                 secure:false,
                //  关闭ssl证书验证
                 rewrite:(path) => path.replace(/^\/api/, ''),
      }
    }
  },
})
}
export default defaultExportConfig;
