import $ from 'jquery';
export class watchResultButton {
    
      constructor() {
        this.title = '预览'
        this.iconSvg = '<svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 768a256 256 0 1 0 0-512 256 256 0 0 0 0 512m0 64a320 320 0 1 1 0-640 320 320 0 0 1 0 640"></path><path fill="currentColor" d="M480 352a32 32 0 0 1 32 32v160a32 32 0 0 1-64 0V384a32 32 0 0 1 32-32"></path><path fill="currentColor" d="M480 512h128q32 0 32 32t-32 32H480q-32 0-32-32t32-32m128-256V128H416v128h-64V64h320v192zM416 768v128h192V768h64v192H352V768z"></path></svg>';
        this.tag = 'button',
        this.showModal = true;
        this.modalWidth =270;
      }
      getValue(editor) {
        return '';
      }
      isActive(editor) {
        return false ;
        // or true
      }
      isDisabled(editor) {
        return false ;
        // or true
      }
      exec(editor, value) {
        // editor.clear();
        // editor.insertText(value); 
        // value 即 this.getValue(editor) 的返回值
      }
      // 弹出框 modal 的定位：1. 返回某一个 SlateNode； 2. 返回 null （根据当前选区自动定位）
      getModalPositionNode(_editor) {
        return null;
      }

      // getModalContentElem(editor){
      //   const $li=$('<ul style="width:100%;"></ul>');
      //   const $content=$('<div style="height:250px;overflow-y:auto;"></div>');
      //   const $button=$('<div style="width:100%;height:50px;"></div>');
      // }
}