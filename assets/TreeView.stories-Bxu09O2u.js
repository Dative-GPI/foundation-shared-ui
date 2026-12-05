import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-CTGJ999y.js";import{F as n}from"./FSTreeView-BHq2Zf7s.js";import{F as T}from"./FSCol-CyzNIZtc.js";import{_ as i}from"./FSDivider-BTo-OxiR.js";import{_}from"./FSIcon-DBs46x4g.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-ByKUGuPb.js";import"./useBreakpoints-D8HUYyiC.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./color-CrtKpKh_.js";import"./elevation-CHOzWQ59.js";import"./VList-D8MowK1t.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./border-CrIG6yb7.js";import"./density-DuAIjBIs.js";import"./rounded-D3Z7T7lV.js";import"./router-DeCoamTe.js";import"./variant-DVY32myd.js";import"./index-B-ZQox0K.js";import"./size-EMVy5Yhj.js";import"./VImg-BhO_DhkL.js";import"./index-C1DMMsgz.js";import"./VIcon-sFfiDdBu.js";import"./VBtn-BfXk30cC.js";import"./group-Dw12Lgju.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./intersectionObserver-CRRJyIGA.js";import"./anchor-DfzNPNkh.js";import"./position-Bb-wFA7S.js";import"./VProgressCircular-CNqPFnao.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./VLabel-mndI3ltD.js";import"./filter-Djvxy2sR.js";import"./FSText-DyHD-Cuu.js";import"./useSlots-Ddz-sUtT.js";import"./FSRow-CLxBRoty.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
