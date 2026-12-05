import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-ppFgzJ8E.js";import{F as r}from"./FSTreeView-DTR4xsdl.js";import{F as T}from"./FSCol-DCWHRCug.js";import{_ as t}from"./FSDivider-SRm3QyQ-.js";import{_}from"./FSIcon-DepzVkr4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-iWozeFrY.js";import"./useBreakpoints-B_r3QWd7.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./color-DqIjgtG9.js";import"./elevation-CCrZPlNS.js";import"./VList-Cu69hH46.js";import"./index-Dn5VVAVP.js";import"./transition-D2-Y7a0H.js";import"./VDefaultsProvider-CXuLbqar.js";import"./border-BckHgNlX.js";import"./density-CUsFU21N.js";import"./rounded-CLFqG-lF.js";import"./router-Dz17XxTY.js";import"./variant-Do_C3kP5.js";import"./index-B5RYUIZG.js";import"./size-CHQVpzsu.js";import"./VImg-BEsNtKHl.js";import"./index-tCUyo4De.js";import"./VIcon-D_8kZPtG.js";import"./VBtn-BumHsgx7.js";import"./group-DPMxKbdl.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./intersectionObserver-jaWODp6l.js";import"./anchor-sqiP4xta.js";import"./position-D00iF9WQ.js";import"./VProgressCircular-Cf6KGA9m.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./VLabel-XtXR-qQO.js";import"./filter-BQ05XyMo.js";import"./FSText-DkBOd410.js";import"./useSlots-BTEAcmOX.js";import"./FSRow-Bpg41V8x.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
