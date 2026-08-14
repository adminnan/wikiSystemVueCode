// import $ from 'jquery';
import type { IButtonMenu , IDomEditor } from '@wangeditor/editor';
export class createHtmlButton implements IButtonMenu  {
    title: string;
    iconSvg?: string | undefined;
    tag: string;
    isShowHtml:boolean;
    showText:string;
      constructor() {
        this.title = '生成Html代码'
        this.iconSvg = '<svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="M832 384H576V128H192v768h640zm-26.496-64L640 154.496V320zM160 64h480l256 256v608a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32m160 448h384v64H320zm0-192h160v64H320zm0 384h384v64H320z"></path></svg>'
        this.tag = 'button';
        this.isShowHtml=false;
        this.showText='';
      }
      
      getValue(editor: IDomEditor): string  {
        console.log(editor);
        const text=editor.getText();
        const reg=/<\s*\/?[a-zA-Z0-9]+\s*\/?>/;
        console.log(text);
        const showHtml=this.isShowHtml;
        if(showHtml){
          this.isShowHtml=false;
          if(this.showText){
            return this.showText;
          }else{
            return '';
          }
        }else{
          this.showText=text;
          this.isShowHtml=true;
          if(reg.test(text)){
            const showText=text.replace(/<\s*\/?[a-zA-Z0-9]+\s*\/?>/gi,'');
            return showText;
          }else{
            return editor.getHtml();
          }
        }
      }
      isActive(editor: IDomEditor):boolean {
        return false;
      };
    //   isActive(editor) {
    //     return false // or true
    //   }
      isDisabled(editor: IDomEditor) {
        return false // or true
      }
      exec(editor: IDomEditor, value:string|boolean) {
        editor.clear();
        editor.insertText(value as string) // value 即 this.getValue(editor) 的返回值
      }
}