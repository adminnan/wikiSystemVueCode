export function isvalidMobile(str){
    const reg=/^1[345789]\d{9}$/;
    return reg.test(str);
}
export default {
    isvalidMobile
};
