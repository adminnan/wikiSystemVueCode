import router from '../router';
import {ElMessage} from 'element-plus';
export default function(){
    let seteInterVal=0;// 定时器
    const timeOut=30*60*1000;
    sessionStorage.setItem("lastTime",new Date().getTime()+'');
    window.onload=function(){
        document.onmousedown=function(){
            sessionStorage.setItem("lastTime",new Date().getTime()+'');
        };
    };
    function checkTimeout(){
        const currentTime=new Date().getTime();
        const lastTime=window.sessionStorage.getItem("lastTime") as any;
        const token=window.sessionStorage.getItem('Authorization');
        if(token){
            if(currentTime-lastTime>=timeOut){
                clearInterval(seteInterVal);
                sessionStorage.clear();
                if((router as any).history.current.fullpath!=="/"&&(router as any).history.current.fullpath!=="/login"){
                    ElMessage.warning({message:'登录超时',showClose:true});
                    router.push({url:"/login",query:{time:new Date().getSeconds(),overtime:'loginout'}} as any);
                    // window.location.reload();
                }
            }
        }
    }
    seteInterVal=setInterval(checkTimeout,2000);
}
