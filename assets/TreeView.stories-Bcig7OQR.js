import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-ChWg1bO0.js";import{F as n}from"./FSTreeView-956K6-fw.js";import{F as T}from"./FSCol-COe1NFk4.js";import{_ as i}from"./FSDivider-Bmvk-BB1.js";import{_}from"./FSIcon-Bp3sTx73.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-g1qUD_xw.js";import"./useBreakpoints-CwUsbGmo.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./color-D4e_dZpm.js";import"./elevation-DiSDk9It.js";import"./VList-D9kmvnW6.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./VDefaultsProvider-C3GIxot4.js";import"./border-aqeOBM0u.js";import"./density-OKRASUA3.js";import"./rounded-BtWJHexY.js";import"./router-3JlcL8q3.js";import"./variant-CLeNVKZN.js";import"./index-DhraZP1z.js";import"./size-CngttphG.js";import"./VImg-C0XMNFpw.js";import"./index-DPanDaW9.js";import"./VIcon-DaRJxL6b.js";import"./VBtn-D3vmwqrO.js";import"./group-DT13Ga8j.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./intersectionObserver-D-TFQjrw.js";import"./anchor-CQZdfAWC.js";import"./position-BUB_-Yez.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./VLabel-8FdqaVPU.js";import"./filter-B5kx70Yo.js";import"./FSText-jFLrOBk9.js";import"./useSlots-DBH3ABeW.js";import"./FSRow-BXp5ti0G.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
