import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-NOOuIVJP.js";import{F as n}from"./FSTreeView-D8VxR2wH.js";import{F as T}from"./FSCol-DTvp4F8g.js";import{_ as i}from"./FSDivider-D_Zzn88V.js";import{_}from"./FSIcon-DFcSGj-g.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DzclIPYn.js";import"./useBreakpoints-CfpCe0NK.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./color-DOKUdgvp.js";import"./elevation-BvLzn9hC.js";import"./VList-DXMgK-VI.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./border-Ku6wUD3-.js";import"./density-Df1sjp5q.js";import"./rounded-qLpUP04I.js";import"./router-rhnz5ukw.js";import"./variant-DUzHwkW3.js";import"./index-IJo9QhLB.js";import"./size-Ct91e7g0.js";import"./VImg-cYISC_l7.js";import"./index-Cf2gz_yp.js";import"./VIcon-C3YxqTUP.js";import"./VBtn-DUlHoSEn.js";import"./group-0sj8x2E-.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./intersectionObserver-B0YJ_XsX.js";import"./anchor-Bx57N36O.js";import"./position-2WiCTxP5.js";import"./VProgressCircular-DqV_n_Pr.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./VLabel-DJLauuIs.js";import"./filter-BQIl1Z2f.js";import"./FSText-CCa8W54v.js";import"./useSlots-CU67mdLL.js";import"./FSRow-CSBPuudd.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
`,be={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},Fe=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,Fe as __namedExportsOrder,be as default};
