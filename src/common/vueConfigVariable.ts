// 1线上，2本地，3测试
// const apiFlag=2;
// exports.apiFlag=apiFlag;

import JSEncrypt from 'jsencrypt';
import { getPublicKey } from '../request/request';
import { useStore } from '../store';
import { ref } from 'vue';
import type { FormInstance} from 'element-plus';

// 公钥加密
export const encryptFun=async (text:string)=>{
    if(typeof window!='undefined'){
        const encrypt=new JSEncrypt();
        const store=useStore();
        const publicKeyStorage=ref(store.publickKey);
        let publicKey='';
        if(publicKeyStorage.value){
            publicKey=publicKeyStorage.value;
        }else{
            const res=await getPublicKey();
             publicKey=res;
             store.setPublickKey(res);
        }
        encrypt.setPublicKey(publicKey);
        const encryptText=encrypt.encrypt(text);
        return encryptText;
    }else{
        return null;
    }
}


// 重置表单
export function resetForm(ref:FormInstance) {
  ref.resetFields();
}

export const testEditorContent=`<p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">陆氏族人一脉，源远流长，先祖开基立业，栉风沐雨，耕读传家，德泽昭彰。历岁月沧桑，子孙繁衍，支分派衍，星罗棋布，然血脉相通，宗亲同源，初心未改。其发展与中华民族的迁徙和融合密切相关，可以追溯到多个时期和多个支系，形成了丰富的文化内涵和家族传统。归纳起来，目前，相对主流的起源有四种说法：</span></span></p>
<p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">第一个源出自颛顼，以先祖名为姓。</span></span></p><p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">据《广韵》所载，华夏部落联盟首领黄帝的嫡子昌意生了颛顼，生活在夏朝前夕的部落联盟时代，颛顼的儿子火神祝融吴回生子陆终，陆终娶鬼方氏之女，生下六个儿子，分别形成不同部族。其长子樊（昆吾氏）在夏朝时被封于昆吾（今山西运城、河南许昌一带），掌管火正，擅长冶金、制陶，为夏朝提供青铜兵器和手工业支持，是夏朝时期重要的部族势力。作为陆终的直系后裔，是陆姓远祖在夏朝的重要存在形式。只是此时的 “陆”姓 并非严格意义上的姓氏，只能算是部族标识，但这个部族传承为后世陆姓的形成奠定了基础。陆终的后裔据说在山东汶上建了一个叫陆国的国家，后来这个陆国被鲁国并掉，他的国民便以国为姓，自称陆氏，慢慢发展就成了现在的陆姓，这么看来，陆姓是一个非常古老的姓氏，得姓时间约超过4,000年。</span></span></p>
<p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">第二支出自妫姓，以先祖封地为姓。</span></span></p>
<p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">据《唐书.宰相世系表》所载，黄帝的后裔（舜帝一脉，舜帝为黄帝的九世孙，相传上古五帝之一），舜帝后裔妫满被周武王封于陈（今河南淮阳），建立陈国。妫满的后代陈完（田敬仲）因避祸逃至齐国，改姓田氏。战国时期，田氏在齐国势力渐渐壮大，最终取代姜氏做了齐国国君，即齐宣王。齐宣王封他的小儿子田通于陆乡（（今山东省德州市陵城区一带），田通的子孙以封地陆乡为姓氏，所以这一支的子孙以地为姓，不再姓田，改姓陆，被称为“平原之陆”。这妫姓陆氏虽不是直接源出陆终，但追根溯源，仍属于黄帝后裔，与黄帝存在血缘传承关系，至今也有两千三四百年历史。</span></span></p><p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">第一种和第二种起源说法都起源于黄帝，是黄帝后裔在不同历史阶段通过部族传承，分地赐姓、诸侯血脉相连形成的姓氏。与封地、诸侯血脉相连。因此，黄帝被视为陆姓的远祖。</span></span></p>
<p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">第三支出自允姓。</span></span></p>
<p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">据《陈留风俗传》和《风俗通义》等资料所载，这一支是西周末年西部的一个叫戎的民族，这个戎族姓允的，生活在秦岭北的骆谷，到了春秋初时，这个允姓戎族戎族又分出一支东迁到河南西部的洛水上游，在今河南嵩县东北伏流城北建立了陆浑国。春秋时期公元525年，晋顷公灭陆浑国，亡国后的遗民子孙遂以国为姓，复姓陆浑，后来慢慢把浑字去掉了，也就姓陆了。</span></span></p><p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">第四其他陆姓来源。</span></span></p><p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">据《魏树.官氏志》所载，在古代，少数民族改姓，帝王赐姓，各个姓氏在历史发展的各个时期里，因各种原因进行的迁徙，通常也是改姓情况发生比较多的时期。当时各少数民族改汉族姓氏的情况非常多，陆姓是个大姓，别的姓氏愿意改姓陆，其中比较具有代表性的一支是北魏孝文帝实行汉化政策改革时期的鲜卑族拓跋部。在北魏孝文帝迁都洛阳后，步六孤氏人口全部改姓陆。主要居住在河南，也是河南陆氏的主要来源，当然这并不是说河南姓陆的人都是鲜卑族的后代，只是这一支鲜卑族步六孤氏，是非常重要，非常有代表性的。</span></span></p>
<p style="margin-bottom: 15px; text-indent: 2em"><span style=""><span style="font-size: 16px">另外陆姓还有一些比较次要的来源，还有一些别的民族也改姓为陆，在这里，我们就不一一展开来说了。</span></span></p><p style="margin-bottom: 15px"><span style=""><span style="font-size: 16px">公安部户政管理研究中心在2019年、2020年和2021年连续三年发布了全国姓名报告，根据这三份报告显示：从常见姓氏地理分布来看，陆姓在广西人数分布最多，陆姓在“百家姓”里排在第57位。</span></span></p>
<p><img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan2.png" width="100%" data-custom="id=abcd&amp;role=god"></p><p><br></p><p><img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan1.png" width="100%" data-custom="id=abcd&amp;role=god"></p><p><br></p><p><img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan3.png" width="100%" data-custom="id=abcd&amp;role=god"></p><p><br></p><p><img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan4.png" width="100%" data-custom="id=abcd&amp;role=god"></p><p><br></p>
<p style="margin-bottom: 15px"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">最后的话：</span></span></p><p style="margin-bottom: 15px"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">截至2025年，关于陆姓的一些数据如下：</span></span></p><p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">陆姓在广西人数分布最多</span></span></p><p style="margin-bottom: 15px;"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">陆姓在“百家姓”里排在第57位</span></span></p><p style="margin-bottom: 15px"><span style=""><span style="font-size: 16px;color:red;font-weight:bold;">陆姓全国总人口约在420万左右</span></span></p>`;

export const testEditorContent2=`<p style="margin-bottom: 15px; text-indent: 2em">
<span style="font-family: SimSun, Songti SC, 宋体, serif">
<span style="font-size: 16px">陆氏族人一脉，源远流长，先祖开基立业，栉风沐雨，耕读传家，德泽昭彰。历岁月沧桑，子孙繁衍，支分派衍，星罗棋布，然血脉相通，宗亲同源，初心未改。其发展与中华民族的迁徙和融合密切相关，可以追溯到多个时期和多个支系，形成了丰富的文化内涵和家族传统。归纳起来，相对主流的起源有四种说法：</span></span></p >
<p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">第一个源流出自颛顼，以先祖名为姓。</span></span></p ><p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">华夏部落联盟首领黄帝的嫡子昌意生了颛顼，生活在夏朝前夕的部落联盟时代，颛顼的儿子火神祝融吴回生子陆终，陆终娶鬼方氏之女，生下六个儿子，分别形成不同部族。其长子樊（昆吾氏）在夏朝时被封于昆吾（今山西运城、河南许昌一带），掌管火正，擅长冶金、制陶，为夏朝提供青铜兵器和手工业支持，是夏朝时期重要的部族势力。作为陆终的直系后裔，是陆氏远祖在夏朝的重要存在形式。只是此时的 “陆”姓 并非严格意义上的姓氏，仅是部族标识，但这个部族传承为后世陆姓的形成奠定了基础。陆终的后裔传到后来在山东汶上建了一个叫陆国的国家，后来这个陆国被鲁国并掉，他的国民便以国为姓，自称陆氏，慢慢发展就成了现在的陆氏，这么看来，陆氏是一个非常古老的姓氏，得姓时间超过4,000年。</span></span></p >
<p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">第二支出自妫姓，以先祖封地为姓。</span></span></p ><p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">黄帝的后裔（舜帝一脉，舜为黄帝的九世孙，相传上古五帝之一），舜帝后裔妫满被周武王封于陈（今河南淮阳），建立陈国。妫满的后代陈完（田敬仲）因避祸逃至齐国，改姓田氏。战国时期，田氏在齐国势力渐渐壮大，最终取代姜氏成为了齐国国君齐宣王。齐宣王封他的小儿子田通于陆乡（（今山东省德州市陵城区一带），田通的子孙以封地陆乡为姓氏，所以这一支的子孙以地为姓，不再姓田，改姓陆，被称为“平原之陆”。这妫姓陆氏虽非直接源出陆终，但追根溯源，仍属于黄帝后裔，与黄帝存在血缘传承关系，至今也有两千三四百年历史。</span></span></p >
<p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">第一种和第二种起源说法都是起源于黄帝，是黄帝后裔在不同历史阶段通过部族传承，分地赐姓、诸侯血脉相连形成的姓氏。与封地、诸侯血脉相连。因此，黄帝被视为陆姓的远祖。</span></span></p ><p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">第三支出自允姓。</span></span></p >
<p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">这一支是西周末年西部的一个民族叫戎，允姓一支后来进入秦岭北的骆谷，在春秋初这个戎族一支又分出一支东迁到河南西部的洛水上游，在今河南嵩县东北伏流城北建立了陆浑国。春秋时期公元前525年 晋顷公灭陆浑国，亡国后的遗民子孙遂以国为氏，姓复姓陆浑，后来慢慢把浑字去掉了，也就姓陆了。</span></span></p >
<p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">第四其他陆姓来源。</span></span></p ><p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">在古代，少数民族改姓，帝王赐姓，各个姓氏在历史发展的各个时期里，因各种原因进行的迁徙，通常也是改姓情况比较多的时期。当时各少数民族改汉族姓氏的情况非常多，陆姓是个大姓，别的姓氏愿意改姓陆，其中比较具有代表性的一支是北魏孝文帝改革时期的鲜卑族拓跋部。在北魏孝文帝改革迁都洛阳以后的步六孤氏，人口还算比较多的步六孤氏，全部改姓陆。主要居住在河南，这是一支很重要的改姓，也是河南陆氏的来源，当然这并不是说河南姓陆的人都是鲜卑族的后代，只是这一支鲜卑族步六孤氏，是非常重要，非常有代表性的。</span></span></p >
<p style="margin-bottom: 15px; text-indent: 2em"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">另外陆姓还有一些比较次要的来源，还有其他兄弟民族也取陆姓作为汉姓的情况，我们就不一一展开来说了。</span></span></p ><p style="margin-bottom: 15px"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px">公安部户政管理研究中心在2019年、2020年和2021年连续三年发布了全国姓名报告，根据这三份报告显示：从常见姓氏地理分布来看，陆姓在广西人数分布最多，陆姓在“百家姓”里排在第57位。</span></span></p >
<p>< img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan2.png" width="100%" data-custom="id=abcd&amp;role=god"></p ><p><br></p ><p>< img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan1.png" width="100%" data-custom="id=abcd&amp;role=god"></p ><p><br></p ><p>< img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan3.png" width="100%" data-custom="id=abcd&amp;role=god"></p ><p><br></p ><p>< img src="https://img.zy1dt.com/upload/zp/image/jiazuqiyuan4.png" width="100%" data-custom="id=abcd&amp;role=god"></p ><p><br></p >
<p style="margin-bottom: 15px"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">最后的话：</span></span></p ><p style="margin-bottom: 15px"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">截至2025年，关于陆姓的一些数据如下：</span></span></p ><p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">陆姓在广西人数分布最多</span></span></p >
<p style="margin-bottom: 15px;"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">陆姓在“百家姓”里排在第57位</span></span></p >
<p style="margin-bottom: 15px"><span style="font-family: SimSun, Songti SC, 宋体, serif"><span style="font-size: 16px;color:red;font-weight:bold;">陆姓全国总人口约在420万左右</span></span></p >`;