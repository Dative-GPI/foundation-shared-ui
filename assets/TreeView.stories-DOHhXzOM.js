import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-BLABslcA.js";import{F as r}from"./FSTreeView-Bp1PWMy8.js";import{F as T}from"./FSCol-DiPaTAkA.js";import{_ as t}from"./FSDivider-7TrckBst.js";import{_}from"./FSIcon-DohsfEt7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BTkQBooF.js";import"./useBreakpoints-DEKJD3yG.js";import"./useColors-B_RR8NxV.js";import"./css-BShYoEb2.js";import"./color-B0QKD4bL.js";import"./elevation-B8Ao1zoo.js";import"./VList-Bj1kea6z.js";import"./index-bkX_RLxa.js";import"./transition-CNQ9Vglj.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./border-MkgD_E7k.js";import"./density-C8-U44e3.js";import"./rounded-COCIalTU.js";import"./router-jS55-256.js";import"./variant-Ckpdt4t8.js";import"./index-ImEa95Qn.js";import"./size-NJfOwu-k.js";import"./VImg-Gu8ZvylG.js";import"./index-CBT8kLnQ.js";import"./VIcon-GTk-gYnb.js";import"./VBtn-DfOsgOOv.js";import"./group-CUNb5ZcD.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./intersectionObserver-BeJaePnW.js";import"./anchor-BJnWncwy.js";import"./position-CmTDaCMH.js";import"./VProgressCircular-CxhHH9LR.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./VLabel-LUv6YQrx.js";import"./filter-C-hSXmXo.js";import"./FSText-D647Is6L.js";import"./useSlots-o1z9LVjW.js";import"./FSRow-BXWANU1p.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
