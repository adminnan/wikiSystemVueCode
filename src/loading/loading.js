import { ElLoading } from 'element-plus';
// import Vue from 'vue';
let loading;
// 存储请求个数
let needLoadingRequestCount=0;
function startLoading(targetdq){
    loading=ElLoading.service({
        lock:true,
        text:"努力加载中...",
        target: targetdq||document.querySelector("#reftable")
    });
};
function endLoading(){
        loading.close();
}
export function showFullScreenLoading(targetdq){
    if(needLoadingRequestCount===0){
        startLoading(targetdq);
    };
    needLoadingRequestCount++;
};
export function hideFullScreenLoading(){
    if(needLoadingRequestCount<=0)return;
    needLoadingRequestCount--;
    if(needLoadingRequestCount===0){
        endLoading();
    };
};
export default{
    showFullScreenLoading,
    hideFullScreenLoading
};
