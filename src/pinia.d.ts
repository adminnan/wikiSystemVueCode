import { defineStore } from 'pinia'
import { PiniaPluginPersist } from 'pinia-plugin-persist'
 
declare module 'pinia' {
  interface DefineStoreOptionsBase {
    persist?: Object
  }
}