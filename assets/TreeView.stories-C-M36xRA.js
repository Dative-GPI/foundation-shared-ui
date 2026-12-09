import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-CKilQI4c.js";import{F as n}from"./FSTreeView-SqpSsgDd.js";import{F as T}from"./FSCol-CZSh5uzs.js";import{_ as i}from"./FSDivider-CzEybi3i.js";import{_}from"./FSIcon-BRKRp60x.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CmsDb6Yu.js";import"./useBreakpoints-DTbx8TBI.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./color-BRfzNRlU.js";import"./elevation-C_WM1T65.js";import"./VList-bkjbazOO.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./border-CeE1D1f8.js";import"./density-D8Fs-fK0.js";import"./rounded-BtzQ90Ch.js";import"./router-BfYA4_7P.js";import"./variant-rBWI3Fdk.js";import"./index-C9d3CDR-.js";import"./size-DO0hS7yA.js";import"./VImg-Bt9np9iF.js";import"./index-gWD5sSY8.js";import"./VIcon-D87a05-2.js";import"./VBtn-DrNAqljT.js";import"./group-h-2EUSXq.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./intersectionObserver-BEEqzo2X.js";import"./anchor-iU8-btvJ.js";import"./position-CdoTKsy7.js";import"./VProgressCircular-KSA_5I51.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./VLabel-v9l0qirZ.js";import"./filter-Cl6u8Jj_.js";import"./FSText-CIoynTuL.js";import"./useSlots-D1QMvMfv.js";import"./FSRow-DCBHNBHG.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
