import{aa as $,c as k,af as h,ag as d,ai as c,m as x,am as f,an as q,ao as _,al as B,r as u,b as l,A as N}from"./iframe-CqaQTXhi.js";import{F as C}from"./FSTreeViewField-h2JrmXiD.js";import{_ as y}from"./FSIcon-BsqnJI98.js";import{u as A}from"./useTreeView-ZDLBhQ12.js";import{u as I}from"./useFolders-DtjOXAKu.js";import{F as M}from"./FSCol-Cwu5D1SH.js";import{_ as V}from"./FSDivider-BcLxpHxi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-B_4ssB9X.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./FSRouterLink-Bcec8x0Q.js";import"./useColors-CW83VpO0.js";import"./VProgressCircular-Bj1JBNa6.js";import"./color-uQlCN3pX.js";import"./intersectionObserver-BbWUxd57.js";import"./size-DyCck3zO.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./easing-DY7PVvcf.js";import"./anchor-ubzqal2j.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./transition-cZksfqAw.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BSLxIYEQ.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./FSSpan-Cigt6HQ5.js";import"./useSlots-j8gPBmhn.js";import"./FSButton-DCNW1ZiI.js";import"./FSText-D37cMHUP.js";import"./attrs-MHE5gvkP.js";import"./useRules-GoBI7Ym2.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./index-GbsXjlHU.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./VIcon-DOwf5xO9.js";import"./density-HjwagAH_.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./rounded-DuTI7A7b.js";import"./index-Cqbt-H4n.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./FSTreeView-ZaJhOekz.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VBtn-BqhmqllD.js";import"./group-CV58SCwO.js";import"./position-Dbqmfta8.js";import"./filter-_3Z7BdRK.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSRadio-BO3CpRHs.js";import"./FSMenu-CP6G5Jrz.js";import"./VMenu-Rxocd_tY.js";import"./composableFactory-BlDK59NH.js";import"./pathCrumb-Db-cq5HI.js";import"./base-BD9mHHcQ.js";const O=$({name:"FSTreeViewFolder",components:{FSTreeViewField:C,FSIcon:y},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:s,entities:i}=I(),a=k(()=>e.exclude?i.value.filter(F=>F.id!==e.exclude&&!F.path.some(D=>D.id===e.exclude)):i.value),o=()=>t({...e.folderFilters}),{onUpdate:U}=A(a,[()=>e.folderFilters],r,o);return{props:e,fetchingFolders:s,folders:a,onUpdate:U}}});function j(e,r,t,s,i,a){return f(),d(C,x({multiple:e.props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(_(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const p=h(O,[["render",j]]),E=$({name:"TreeViewFolderVariations",setup(){const e=u(null),r=u([]),t=u(null);return{value1:e,value2:r,value3:t}}});function P(e,r,t,s,i,a){return f(),d(M,null,{default:c(()=>[l(p,{label:e.$tr("ui.examples.folder","Folder"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-multiple-selection","Folder with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),l(V),l(p,{label:e.$tr("ui.examples.folder-with-sawn-branch","Folder with sawn branch"),exclude:"1",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const z=h(E,[["render",P]]),G=`<template>
  <FSCol>
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder', 'Folder')"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder-with-multiple-selection', 'Folder with multiple selection')"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewFolder
      :label="$tr('ui.examples.folder-with-sawn-branch', 'Folder with sawn branch')"
      exclude="1"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewFolderVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string | null>(null);

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,nr={title:"Core/Components/TreeViews/TreeViewFolder",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Folder"}},m={render:()=>N(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},mr=["Default","Variations"];var w,v,g;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Folder"
  }
}`,...(g=(v=n.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var S,b,T;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TreeViewFolderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewFolderVariationsSource } } }
}`,...(T=(b=m.parameters)==null?void 0:b.docs)==null?void 0:T.source}}};export{n as Default,m as Variations,mr as __namedExportsOrder,nr as default};
