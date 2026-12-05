import{aa as b,ag as S,an as F,ah as w,aj as a,b as e,A as G}from"./iframe-Cj2ttLEu.js";import{F as r}from"./FSTreeView-7ikfXkue.js";import{F as T}from"./FSCol-DHHZv121.js";import{_ as t}from"./FSDivider-DWAN6bqU.js";import{F as v}from"./FSIcon-BBsQHmYN.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B_kONFug.js";import"./useBreakpoints-AKP3XcxB.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./color-Bv9JFTUI.js";import"./elevation-DFd_OhsK.js";import"./VList-anxP2ZfH.js";import"./index-CrqLqI5l.js";import"./transition-CN7hegjx.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./border-Bc8JJ6yi.js";import"./density-Dm6Mlz-a.js";import"./rounded-v9l-in7i.js";import"./router-BZm7qkai.js";import"./variant-CycCFDKT.js";import"./index-BUVokY3D.js";import"./size-Bbp2depq.js";import"./VImg-CY5Q6A1W.js";import"./index-BbGajGbl.js";import"./VIcon-CWaX5SSm.js";import"./VDivider-dVqls8K9.js";import"./VBtn-D8YmihV8.js";import"./group-BBzqqZdw.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./intersectionObserver-Dj6ccKpx.js";import"./anchor-CQvTtae8.js";import"./position-BcLJ4qTf.js";import"./VProgressCircular-Dhcfg2kl.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./VLabel-Cf7YjJ7N.js";import"./filter-D4WrW7qZ.js";import"./FSText-CsyEJBoc.js";import"./useSlots-BCLRn2H4.js";import"./FSRow-BSlmTsCq.js";const _=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,I,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(v,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const h=S(_,[["render",g]]),C=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:r,tags:["autodocs"],argTypes:{}},o={args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},i={render:()=>G(h),parameters:{controls:{disable:!0},docs:{source:{code:C}}}},we=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(c=(d=i.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{o as Default,i as Variations,we as __namedExportsOrder,Fe as default};
