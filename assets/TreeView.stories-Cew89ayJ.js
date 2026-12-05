import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-B8YepOro.js";import{F as r}from"./FSTreeView-Bh146D99.js";import{F as T}from"./FSCol-BvyOe-yP.js";import{_ as t}from"./FSDivider-N4fsPtc5.js";import{_}from"./FSIcon-DKZEoRu2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-XUGGupGj.js";import"./useBreakpoints-XKpBvjrG.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./color-CUj4VDfd.js";import"./elevation-BvmG6Eal.js";import"./VList-mskF_hoM.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./VDefaultsProvider-DLTru_BU.js";import"./border-EFjuCKA6.js";import"./density--4t82qc_.js";import"./rounded-CmagqhO7.js";import"./router-DSFsmOgy.js";import"./variant-B2xcEujI.js";import"./index-DMotR1rk.js";import"./size-CamllrmH.js";import"./VImg-BaDURwT1.js";import"./index-8DiCeQLw.js";import"./VIcon-D-RiFyjn.js";import"./VBtn-D4-zC13p.js";import"./group-CxM5OJRx.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./intersectionObserver-A8LIiICj.js";import"./anchor-Cbs8B6hd.js";import"./position-CmwinQ3l.js";import"./VProgressCircular-DlpKDaJe.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./VLabel-DfuMeJEv.js";import"./filter-BP0cMEqf.js";import"./FSText-Cn0lP3yO.js";import"./useSlots-CRV3_pPB.js";import"./FSRow-CiLrY2wG.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
