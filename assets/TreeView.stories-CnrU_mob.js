import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-QyqT_2C4.js";import{F as n}from"./FSTreeView-DAiRstIs.js";import{F as T}from"./FSCol-DMOCFiX8.js";import{_ as i}from"./FSDivider-7h8uJh5O.js";import{_}from"./FSIcon-DWFB6_mQ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DsjCr_XA.js";import"./useBreakpoints-DNvbRGDk.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./color-D9QnzjdJ.js";import"./elevation-BoErLJ_a.js";import"./VList-BoHtmriz.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./border-CWBXqozT.js";import"./density-Dcin4X7K.js";import"./rounded-DV--YyXZ.js";import"./router-4a0_ZTME.js";import"./variant-DnV325QX.js";import"./index-BTb9hcEt.js";import"./size-DIT7cU7l.js";import"./VImg-fqzqBs6j.js";import"./index-7uazTp-I.js";import"./VIcon-BxpqLi_P.js";import"./VBtn-BKA0HRFs.js";import"./group-Cl8bIyWd.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./position-BaCKu1Px.js";import"./VProgressCircular-BqwXfPEn.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./VLabel-ByE3ndDs.js";import"./filter-BZY3XmcU.js";import"./FSText-D3E8ajF9.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSRow-xJ-qW8-Z.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
