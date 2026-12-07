import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-Dq1Ehh4q.js";import{F as n}from"./FSTreeView-CQzXyszx.js";import{F as T}from"./FSCol-DCvxQM3q.js";import{_ as i}from"./FSDivider-CJ76Yo4I.js";import{_}from"./FSIcon-BmVDCr68.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-C8EXawyW.js";import"./useBreakpoints-DSuMSXmM.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./VList-rGPN1D6f.js";import"./index-Bnthc0We.js";import"./transition-CRPs7TJ0.js";import"./VDefaultsProvider-3hTfohez.js";import"./border-DAHdZIq2.js";import"./density-RscNfGJd.js";import"./rounded-BXJJwnBn.js";import"./router-C2bVSAjt.js";import"./variant-BMOsf8k7.js";import"./index-ClEsxbkz.js";import"./size-Drv_KcCh.js";import"./VImg-B1d_uma7.js";import"./index-DR_ZhA5S.js";import"./VIcon-aOXE7672.js";import"./VBtn-CreCWYX8.js";import"./group-D1avFdnx.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./intersectionObserver-BG2eFXjj.js";import"./anchor-Blcq0h28.js";import"./position-D4ew7KAM.js";import"./VProgressCircular-inKIda1-.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./VLabel-Fj21kCeb.js";import"./filter-BrUIOryu.js";import"./FSText-LAMX95Ai.js";import"./useSlots-BgZlUOGR.js";import"./FSRow-DCXGlgzb.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
