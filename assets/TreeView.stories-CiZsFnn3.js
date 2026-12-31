import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-Bg2LHfbk.js";import{F as n}from"./FSTreeView-CnEMRZjg.js";import{F as T}from"./FSCol-B-fQlsqm.js";import{_ as i}from"./FSDivider-CepBM9S_.js";import{_}from"./FSIcon-DgVXcX6T.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BsUUol5X.js";import"./useBreakpoints-BxP3qh29.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./color-DBZ401Qc.js";import"./elevation-xB319f6L.js";import"./VList-DwVBH2Es.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./border-CHyTgpqB.js";import"./density-DbeSM5FU.js";import"./rounded-uxzZ7CDI.js";import"./router-D1oVUHuh.js";import"./variant-D_dPUd-D.js";import"./index-CDQf8tef.js";import"./size-BcjBLUuf.js";import"./VImg-B8O2Rfkt.js";import"./index-CeMmhNdC.js";import"./VIcon-Cyg6lLFJ.js";import"./VBtn-BJCouO8G.js";import"./group-CsIgG3wi.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./intersectionObserver-CfzksODW.js";import"./anchor-DE1dbtGr.js";import"./position-Dk_ryqf2.js";import"./VProgressCircular-CX-ksFPS.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./VLabel-Bf3QwykE.js";import"./filter-BkIcJp1X.js";import"./FSText-BrIEZV9y.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSRow-BXcZH9Yg.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},we=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,we as __namedExportsOrder,Fe as default};
