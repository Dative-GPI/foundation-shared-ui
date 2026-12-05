import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-BjKqRKjf.js";import{F as n}from"./FSTreeView-DROftS28.js";import{F as T}from"./FSCol-CCdNWctZ.js";import{_ as i}from"./FSDivider-IUdOQRX6.js";import{_}from"./FSIcon-DiTzNv1a.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DTUki_Gf.js";import"./useBreakpoints-DAjHR5jx.js";import"./useColors-8Q79w0Aq.js";import"./css-CxSVYPaV.js";import"./color-DQV-D7Li.js";import"./elevation-hXkfG4lr.js";import"./VList-BbIEK9ZW.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./VDefaultsProvider-p-48zu_S.js";import"./border-DpMXtjfv.js";import"./density-DFlYXXFG.js";import"./rounded-ClhruRe4.js";import"./router-r_MgOrPY.js";import"./variant-KYUdknnb.js";import"./index-7YoCBqbs.js";import"./size-Dz1OuoDj.js";import"./VImg-C0lXfi3g.js";import"./index-Dx9YzAaq.js";import"./VIcon-BFBF-o8D.js";import"./VBtn-BbH5Jp1C.js";import"./group-B6tWHnpc.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./intersectionObserver-CnXGshdi.js";import"./anchor-yCZ_Od4W.js";import"./position-BGJ0qUhx.js";import"./VProgressCircular-BM9FaBBs.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./VLabel-CFp-shOv.js";import"./filter-B9bwBNhR.js";import"./FSText-59EQn7HA.js";import"./useSlots-_VsQYTYt.js";import"./FSRow-db5Savue.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
