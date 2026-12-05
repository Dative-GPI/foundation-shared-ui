import{ac as b,ah as S,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-BWkz3moe.js";import{F as r}from"./FSTreeView-BiyAx3Ed.js";import{F as T}from"./FSCol-DNgwMTem.js";import{_ as t}from"./FSDivider-zmN1rgDI.js";import{_}from"./FSIcon-DylxsUMw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Cj_cPNHi.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./color-DNw7zZea.js";import"./elevation-BXbr4dMt.js";import"./VList-Bqf-FEKk.js";import"./index-CxnwP1z-.js";import"./transition-Du38m7OC.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./border-5am16LL9.js";import"./density-D00MT1Gd.js";import"./rounded-E0l9Ck73.js";import"./router-0W64Gj1q.js";import"./variant-_rBHkymP.js";import"./index-ChQ5F09q.js";import"./size-MudPYcKk.js";import"./VImg-l5EkgzGt.js";import"./index-Bd-Te2RF.js";import"./VIcon-ni9uYMG4.js";import"./VBtn-BrCbN3FO.js";import"./group-D8bX04xK.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./intersectionObserver-C_gYZRgl.js";import"./anchor-BGOO4Sn4.js";import"./position-CbZ1pH02.js";import"./VProgressCircular-7Xm89zxN.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./VLabel-DM1p1dGO.js";import"./filter-DHS_4-1c.js";import"./FSText-C8cGhKZA.js";import"./useSlots-fY0k5LI2.js";import"./FSRow-BVT90Aq6.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(n,u,f,g,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",h]]),I=`<template>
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
`,Se={title:"Shared/Components/TreeView",component:r,tags:["autodocs"],argTypes:{}},o={args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},i={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},Fe=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
}`,...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,d,c;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(c=(d=i.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{o as Default,i as Variations,Fe as __namedExportsOrder,Se as default};
