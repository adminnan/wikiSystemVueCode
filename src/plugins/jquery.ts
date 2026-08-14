import jQuery from 'jquery';
 
export default {
  install: (app:any) => {
    app.config.globalProperties.$ = jQuery
    app.config.globalProperties.jQuery = jQuery
    app.provide('jQuery', jQuery)
  }
}