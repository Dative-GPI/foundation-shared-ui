import{ag as S,al as b,as as F,am as w,ao as a,b as e,B as G}from"./iframe-CkBeCRg1.js";import{F as n}from"./FSTreeView-Bv06i0QW.js";import{F as T}from"./FSCol-DuxGvjN4.js";import{_ as i}from"./FSDivider-CdK55LpZ.js";import{_}from"./FSIcon-rdcTBtW6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-KN3S_Lf-.js";import"./useBreakpoints-BTX2vj2k.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./VList-CahlOJM2.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./border-BXlwZ-YJ.js";import"./density-CmXovJGs.js";import"./rounded-5pa_Yr3u.js";import"./router-CdDLp_WU.js";import"./variant-DgP50nPh.js";import"./index-CnZgQ0jw.js";import"./size-DKGPRplY.js";import"./VImg-iqPmkQz6.js";import"./index-Dc-Krd6_.js";import"./VIcon-Ctu31ROp.js";import"./VBtn-D9El6D-2.js";import"./group-Butnmyzx.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./position-CA_7mKIn.js";import"./VProgressCircular-BU66BvjH.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./VLabel-fAt9ms3k.js";import"./filter-DjJHCnPl.js";import"./FSText-CyKReT4f.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSRow-pvQOH7xM.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,V,h,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),g=`<template>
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
