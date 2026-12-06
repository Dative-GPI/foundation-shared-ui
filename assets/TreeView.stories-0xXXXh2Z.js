import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-DoguCnDT.js";import{F as n}from"./FSTreeView-DjYDVn9V.js";import{F as T}from"./FSCol-DuOouvE0.js";import{_ as i}from"./FSDivider-rgGCq4yW.js";import{_}from"./FSIcon-nyFs8vn8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DSiZwkit.js";import"./useBreakpoints-COo5Tgpo.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./color-lOOmyu8T.js";import"./elevation-BrHeLl5T.js";import"./VList-3M_3x_l7.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./VDefaultsProvider-XV_67NoA.js";import"./border-HU3yxSm8.js";import"./density-N5OpSi91.js";import"./rounded-C3YCgItP.js";import"./router-sl8v3z6p.js";import"./variant-B0t8jK5k.js";import"./index-D-C7L1PN.js";import"./size-DSbP_aIf.js";import"./VImg-CPW-KmJl.js";import"./index-Bhxp-mXz.js";import"./VIcon-CPT8_Anq.js";import"./VBtn-D1GhN73Z.js";import"./group-Cc6IgI2Q.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./intersectionObserver-Cakl-7bM.js";import"./anchor-BME67w2n.js";import"./position-DcuT7Kyo.js";import"./VProgressCircular-DCqkCBcB.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./VLabel-C71MA_Rx.js";import"./filter-W0e9506g.js";import"./FSText-D9OKyW96.js";import"./useSlots-ByY0l9lo.js";import"./FSRow-Co8OG1sE.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
