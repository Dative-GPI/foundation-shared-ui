import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-BEjr9Jrn.js";import{F as r}from"./FSTreeView-BOTtipX6.js";import{F as T}from"./FSCol-MXFGcN6y.js";import{_ as t}from"./FSDivider-_JD-fSq4.js";import{_}from"./FSIcon-CsSYTmlT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DWQaxJ45.js";import"./useBreakpoints-B1Speyhg.js";import"./useColors-DF2cp--9.js";import"./css-9XU4WNqn.js";import"./color-DkzM4BZK.js";import"./elevation-EwNqkIlJ.js";import"./VList-CUWKxkby.js";import"./index-DjJH9mRB.js";import"./transition-D5tC_p1s.js";import"./VDefaultsProvider-CrejH4xE.js";import"./border-C7iYXTwq.js";import"./density-B6Tx7dh6.js";import"./rounded-kbkWuFJ2.js";import"./router-PYtsBSFe.js";import"./variant-ttMihVZ3.js";import"./index-CUDh5PNa.js";import"./size-BgQefr7L.js";import"./VImg-5iBLpJQd.js";import"./index-IKzGsZbb.js";import"./VIcon-C5DkFJ4b.js";import"./VBtn-B4aY8RWN.js";import"./group-byemQkqw.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./intersectionObserver-ChXYUXMg.js";import"./anchor-C-uNoFhf.js";import"./position-iviV8G1n.js";import"./VProgressCircular-CjyVkpo2.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./VLabel-zgAdmLbW.js";import"./filter-DSaED21p.js";import"./FSText-Dbmnhgod.js";import"./useSlots-CjlgMs9k.js";import"./FSRow-CidnvX9G.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
