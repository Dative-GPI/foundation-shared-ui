import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-De564Lvy.js";import{F as r}from"./FSTreeView-DrXMcMms.js";import{F as T}from"./FSCol-DWYCFRJ_.js";import{_ as t}from"./FSDivider-ClaeVaXt.js";import{_}from"./FSIcon-jJ3SMmGH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-oAg19riV.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./color-Dew67lZ5.js";import"./elevation-CXA75yB2.js";import"./VList-Cct5S5Eq.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./VDefaultsProvider-CykbZMRH.js";import"./border-xqhRW8E0.js";import"./density-Bl9AYoQi.js";import"./rounded-CAyt5aWE.js";import"./router-h-H0GcNS.js";import"./variant-dau4E0HH.js";import"./index-CvTcGn1x.js";import"./size-DwV3e8PF.js";import"./VImg-CaNpXLnj.js";import"./index-3iFR3_JY.js";import"./VIcon-CSI-R79Y.js";import"./VBtn-CHsOhFQP.js";import"./group-ChN9oS04.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./intersectionObserver-CGOawXOz.js";import"./anchor-CCs4m8hj.js";import"./position-CtsBhOvI.js";import"./VProgressCircular-BLQwFda8.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./VLabel-sK8Ev69S.js";import"./filter-CZLykSyj.js";import"./FSText-CNxgkCgG.js";import"./useSlots-BcFBxyLv.js";import"./FSRow-Bc1yQcyV.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
