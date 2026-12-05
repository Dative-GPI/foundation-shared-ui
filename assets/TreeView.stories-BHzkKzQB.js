import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-D66aMssq.js";import{F as r}from"./FSTreeView-rC7I9_di.js";import{F as T}from"./FSCol-ZQsvlvlu.js";import{_ as t}from"./FSDivider-DiXOndBM.js";import{_}from"./FSIcon-BOKikhNu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Di3FCchD.js";import"./useBreakpoints-DA4C5BU1.js";import"./useColors-CBh8UXXb.js";import"./css-CSYD2b8o.js";import"./color-BGBH_ofn.js";import"./elevation-CVupcpGk.js";import"./VList-3rbLDfRW.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./border-Ua3jKm5W.js";import"./density-Dpw5K7Y6.js";import"./rounded-C1bO1qni.js";import"./router-DJaftVBW.js";import"./variant-DzbJDwLD.js";import"./index-gRDotd2t.js";import"./size-CHb9InAl.js";import"./VImg-DuMd95wV.js";import"./index-B3D3jRU_.js";import"./VIcon-cu7EpKkS.js";import"./VBtn-3Q0NeQa0.js";import"./group-D2vfIZci.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./intersectionObserver-DmWHhma8.js";import"./anchor-3Q5UAXgw.js";import"./position-B_1rv8N7.js";import"./VProgressCircular-BtIpFCUL.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./VLabel-9o3cZGzS.js";import"./filter-CVHbP3ym.js";import"./FSText-DuJMK2v2.js";import"./useSlots-DYTPHP8z.js";import"./FSRow-lMkV5MGu.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
