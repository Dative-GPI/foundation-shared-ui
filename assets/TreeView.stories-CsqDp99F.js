import{ag as S,al as b,as as F,am as w,ao as a,b as e,B as G}from"./iframe-B4pK-IKK.js";import{F as n}from"./FSTreeView-DBWPli6C.js";import{F as T}from"./FSCol-BoTXoxNu.js";import{_ as i}from"./FSDivider-YTMX9GiC.js";import{_}from"./FSIcon-fd8zgc1y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BLGLkYtk.js";import"./useBreakpoints-CU-rq_Bp.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./color-CYSonI7u.js";import"./elevation-CNhtlUtL.js";import"./VList-CQFztBze.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./VDefaultsProvider-D_tJYghF.js";import"./border-CHPbctqB.js";import"./density-BAC7rnVs.js";import"./rounded-yrQoEyeS.js";import"./router-BZensKhh.js";import"./variant-_Qgg_40W.js";import"./index-DSoKD-cV.js";import"./size-BlSHxfGZ.js";import"./VImg-DtLkQOZW.js";import"./index-Dgu8HksN.js";import"./VIcon-B_ynWHT8.js";import"./VBtn-xwA6omSL.js";import"./group-CmkgsT9t.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./intersectionObserver-DzKo3Atn.js";import"./anchor-B_aSHcVB.js";import"./position-CvhLb3wz.js";import"./VProgressCircular-Zho1nol-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./VLabel-DmK8_2Sf.js";import"./filter-B4kWj1eq.js";import"./FSText-BKQzWpfn.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSRow-DNH4slfy.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,V,h,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),g=`<template>
  <FSCol>
    <FSTreeView
      width="100%"
      :items="items"
    >
      <template
        #prepend="{ item }"
      >
        <FSIcon
          :icon="item.icon"
        />
      </template>
    </FSTreeView>
    <FSDivider />
    <FSTreeView
      :items="items"
    />
    <FSDivider />
    <FSTreeView
      :items="items"
    />
    <FSDivider />
    <FSTreeView
      :items="items"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TreeViewVariations",
  setup() {
    const items = [{
      id: 0,
      label: "Group 1",
      icon: "mdi-account"
    }, {
      id: 1,
      label: "Group 2"
    }, {
      id: 2,
      label: "Group 3"
    }, {
      id: 3,
      label: "Group 4",
      icon: "mdi-folder",
      parentId: 0
    }, {
      id: 4,
      label: "Group 5",
      parentId: 0
    }, {
      id: 5,
      label: "Group 6",
      parentId: 3
    }];
    const value1 = null;
    const value2 = ["0", "1", "2"];

    return {
      items,
      value1,
      value2
    };
  }
});
<\/script>
`,Fe={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:g}}}},we=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,we as __namedExportsOrder,Fe as default};
