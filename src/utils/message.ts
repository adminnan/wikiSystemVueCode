import { ElMessage } from "element-plus";

/**
 * 成功消息
 * @param msg
 */
export function successMsg(msg:string) {
  ElMessage.success({ message: msg, showClose: true });
}

/**
 * 错误消息
 * @param msg
 */
export function errorMsg(msg:string) {
  ElMessage.error({ message: msg, showClose: true });
}

/**
 * 警告消息
 * @param msg
 */
export function warningMsg(msg:string ) {
  ElMessage.warning({ message: msg, showClose: true });
}

/**
 * 提示消息
 * @param msg
 */
export function infoMsg(msg:string ) {
  ElMessage.info({ message: msg, showClose: true });
}
