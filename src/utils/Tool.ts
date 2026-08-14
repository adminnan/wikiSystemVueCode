export function array2tree(array:Array<any>,parentId:number){
if(array.length==0){
    return [];
}
const result=[];
for(let i=0;i<array.length;i++){
    if(Number(array[i].parent)==Number(parentId)){
        result.push(array[i]);
        const children=array2tree(array,array[i].id);
        if(array[i].children&&array[i].children.length){
            array[i].children=children;
        }else{
            array[i].children=[];
            array[i].children=children;
        }
    }
}
return result;
}