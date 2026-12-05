import{ac as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-ExwPJFd7.js";import{F as n}from"./FSTreeView-B3bKrEE0.js";import{F as T}from"./FSCol-OvhJ4lbn.js";import{_ as i}from"./FSDivider-DjtfVboC.js";import{_}from"./FSIcon-DO5Y-l8O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-2kEgpA0f.js";import"./useBreakpoints-Doc62VyH.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./VList-aC76crJG.js";import"./index-2AM6l_Cl.js";import"./transition-1lzuOnyA.js";import"./VDefaultsProvider-FPpERqd3.js";import"./border-D3tAwtOc.js";import"./density-U1A_NptW.js";import"./rounded-DnMIT-T1.js";import"./router-DJoTXiF7.js";import"./variant-DqoLRABs.js";import"./index-BV6ewYxl.js";import"./size-Cb5ANOj1.js";import"./VImg-BIfO0Exd.js";import"./index-BbazAI_w.js";import"./VIcon-CxQ2aFm1.js";import"./VBtn-CGFAd0SI.js";import"./group-CFhWssG4.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./intersectionObserver-CkC2d8G6.js";import"./anchor-BoHI9Jfw.js";import"./position-DYGBLLUi.js";import"./VProgressCircular-B7p8wHzs.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./VLabel-WTQkzZ0o.js";import"./filter-GkEHI6CL.js";import"./FSText-XDVhCmI3.js";import"./useSlots-fL82tTrx.js";import"./FSRow-BDUIMMGj.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
