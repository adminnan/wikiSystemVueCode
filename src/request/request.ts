import http from './http';
import {useStore} from '../store'

// 获取文章列表
export const getArticleList= async (data={})=>{
    const res=await http.httpPost('/article/getArticle',data);
    return res.data;
}
// 添加文章信息
export const addArticleInfo=async (data:Object)=>{
    const res=await http.httpPost("/article/addArticle",data);
    return res;
}
// 修改文章信息
export const updateArticleInfo=async (data:Object)=>{
    const res=await http.httpPost("/article/updateArticleById",data);
    return res;
}
// 删除文章信息
export const deleteArticleInfoById=async (id:number)=>{
    const res=await http.httpGet("/article/delArticleById?id="+id);
    return res;
}
// 管理员账号登录
export const adminLogin=async (data:loginType)=>{
    const res=await http.httpPost('/auth/login',data);
    return res;
}
interface loginType{
    username:string,
    password:string
}
// 登录超时刷新token
export const refreshTokenApi=async ()=>{
    const store=useStore();
    const res=await http.httpGet('/auth/refreshToken');
    return res;
}
// 管理员信息
export const getAdminList=async (data={})=>{
    const res=await http.httpPost('/admin/getAdmins',data);
    return res.data;
}
// 添加管理员信息
export const addAdminInfoApi=async (data:any)=>{
    const res=await http.httpPost('/admin/addAdmin',data);
    return res;
}
// 重置管理员信息
export const resetAdminPassword=async (id:number)=>{
    const res=await http.httpGet('/admin/resetPassword?id='+id);
    return res;
}
// 修改管理员信息
export const updateAdminInfoApi=async (data:any)=>{
    const res=await http.httpPost('/admin/updateAdmin',data);
    return res;
}
// 删除管理员信息
export const delAdminInfoApi=async (id:number)=>{
    const res=await http.httpGet('/admin/delAdmin?id='+id);
    return res;
}
// 修改自己账号的密码
export const updateAdminPassword=async (data:any)=>{
    const res=await http.httpPost('/admin/updatePassword',data);
    return res;
}
// 获取加密公钥
export const getPublicKey=async ()=>{
    const res=await http.httpGet('/getPublicKey');
    return res;
}
// 上传图片
export const uploadImgFile=async (data=new FormData())=>{
    const res=await http.httpAxios({url:'/image/upload',data,headers:{'Content-Type':'multipart/form-data'},method:'POST'});
    return res;
}
// 上传图片测试接口
export const testUploadImgFile=async (data=new FormData())=>{
    const res=await http.httpAxios({url:'/upload',data,headers:{'Content-Type':'multipart/form-data'},method:'POST'});
    return res;
}
// 获取所有家族成员信息
export const getFamilyList=async (data:any)=>{
    const res=await http.httpPost('/tree/getFamilyMember',data);
    return res.data;
}
// 新增家族成员信息
export const addFamilyInfo=async (data:any)=>{
    const res=await http.httpPost('/tree/addFamilyMember',data);
    return res;
}
// 修改家族成员信息
export const updateFamilyInfo=async (data:any)=>{
    const res=await http.httpPost('/tree/updateFamilyMember',data);
    return res;
}
// 删除家族成员信息
export const delFamilyInfo=async (id:number)=>{
    const res=await http.httpGet('/tree/delFamilyMember?id='+id);
    return res;
}
// 通过姓名获取名字列表
export const getNameList=async (name:string,gender:number)=>{
    const res=await http.httpGet('/tree/getNameList?name='+(name||'')+'&&gender='+(gender||''));
    return res;
}
// 根据成员id查询家族树
export const getFamilyTreeById=async (id:number)=>{
    const res=await http.httpGet('/tree/getTreeById?id='+id);
    return res;
}
// 获取所有行政区划的数据
export const getXzqhList=async (param:any)=>{
    const res=await http.httpGet('/address/getAddress?pageNum='+param.pageNum
        +'&&pageSize='+param.pageSize+'&&name='+(param.name||''));
    return res;
}
// 添加省市区信息
export const addXzqhInfo=async (data:any)=>{
    const res=await http.httpPost('/address/addAddress',data);
    return res;
}
// 修改省市区信息
export const updateXzqhInfo=async (data:any)=>{
    const res=await http.httpPost('/address/updateAddress',data);
    return res;
}
// 删除省市区信息
export const delXzqhInfo=async (id:number)=>{
    const res=await http.httpGet('/address/delAddressById?id='+id);
    return res;
}
// 获取直播信息列表
export const getLiveInfoList=async (data={})=>{
    const res=await http.httpPost('/liveStream/getLiveStreams',data);
    return res.data;
}
// 新增直播信息
export const addLiveStreamInfo=async (data:any)=>{
    const res=await http.httpPost('/liveStream/addLiveStream',data);
    return res;
}
// 修改直播信息
export const updateLiveStreamInfo=async (data:any)=>{
    const res=await http.httpPost('/liveStream/updateLiveStream',data);
    return res;
}
// 删除直播信息
export const deleteLiveStreamInfo=async (id:number)=>{
    const res=await http.httpGet('/liveStream/delLiveStreamById?id='+id);
    return res;
}
// 获取图片列表
export const getImgList=async (data={
  "pageNum": 1,
  "pageSize": 10
})=>{
    const res=await http.httpPost('/image/getImg',data);
    return res.data;
}
// 添加图片信息
export const addImgInfo=async (data={})=>{
    const res=await http.httpPost('/image/addImg',data);
    return res;
}
// 修改图片信息
export const updateImgInfo=async (data={})=>{
    const res=await http.httpPost('/image/updateImg',data);
    return res;
}
// 删除图片信息
export const delImgInfo=async (id:number)=>{
    const res=await http.httpGet('/image/delImg?id='+id);
    return res;
}
// 获取基础信息
export const getUsInfo=async ()=>{
    const res=await http.httpGet('/us/getUsInfo');
    return res;
}
// 修改基础信息
export const updateUsInfo=async (data={})=>{
    const res=await http.httpPost('/us/updateUs',data);
    return res.data;
}
// 获取用户位置信息
export const getLocation=async (data={})=>{
    const res=await http.httpPost('/lati/getLatis',data);
    return res.data;
}
// 添加用户地理位置
export const addLocation=async (data:any)=>{
    const res=await http.httpPost('/lati/addLati',data);
    return res.data;
}
// 修改用户地理位置
export const updateLocation=async (data:any)=>{
    const res=await http.httpPost('/lati/updateLatiById',data);
    return res.data;
}
// 删除用户地理位置
export const delLocation=async (id:number)=>{
    const res=await http.httpGet('/lati/delLatiById?id='+id);
    return res;
}