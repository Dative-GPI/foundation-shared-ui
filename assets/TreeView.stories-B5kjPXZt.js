import{ap as S,aw as b,aD as w,ax as F,az as a,b as e,B as G}from"./iframe-DE0PSNpF.js";import{F as n}from"./FSTreeView-Bc6reVCf.js";import{F as T}from"./FSCol-SFln5q6S.js";import{_ as i}from"./FSDivider-_22DEC3e.js";import{_}from"./FSIcon-D691SAmY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-oD3FVGdl.js";import"./useBreakpoints-C6_F8sBy.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./color-CSCN9iko.js";import"./elevation-DGIbz1Az.js";import"./VList-BzuzIay3.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./border-p01P-H_n.js";import"./density-D8tUBPLx.js";import"./rounded-DdyJDo-i.js";import"./router-DYlWxc7o.js";import"./variant-8ww4ZRAC.js";import"./index-DQCVmCfB.js";import"./size-_Zvqg3hZ.js";import"./VImg-D_d_1EC7.js";import"./index-BgljU0R7.js";import"./VIcon-BtfoQ3Lm.js";import"./VBtn-DKRmqglV.js";import"./group-MUhr319V.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./position-BY71hR0B.js";import"./VProgressCircular-CfHOzanm.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./VLabel-B2mtnjlP.js";import"./filter-DjxJzCZx.js";import"./FSText-BHJjQfdE.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSRow-4-fufKzE.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,V,g,D,$){return w(),F(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),h=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},Ge=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,Ge as __namedExportsOrder,Fe as default};
