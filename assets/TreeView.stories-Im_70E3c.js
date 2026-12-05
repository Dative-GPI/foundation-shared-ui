import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-BZxavCRf.js";import{F as r}from"./FSTreeView-D4xQwds1.js";import{F as T}from"./FSCol-CUsSAbns.js";import{_ as t}from"./FSDivider-DLVJX_67.js";import{_}from"./FSIcon-BcAJg67h.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CMqd1ENa.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useColors-BLLxtA7t.js";import"./css-E5CjE1ac.js";import"./color-C9_cIWFp.js";import"./elevation-M7cRaBQE.js";import"./VList-D6YVGQ1J.js";import"./index-CiE2Z3PH.js";import"./transition-xNGgt7aB.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./border-Cp85zVvy.js";import"./density-D5kwS2sX.js";import"./rounded-DOIC99Ya.js";import"./router-CHQ2X4T-.js";import"./variant-CmLOZOkn.js";import"./index-BcEGx48X.js";import"./size-NRX1d6RP.js";import"./VImg-CaiQLn-k.js";import"./index-BBa1aQ21.js";import"./VIcon-BI2tm2Vi.js";import"./VBtn-oByymuGr.js";import"./group-CKOpnvAN.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./intersectionObserver-CbNC3_ba.js";import"./anchor-DdgIBpXv.js";import"./position-Cl-R8QNS.js";import"./VProgressCircular-DTs9W1xD.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./VLabel-QUihaUxW.js";import"./filter-DlO_tevz.js";import"./FSText-BAeVnxsh.js";import"./useSlots-DsjYBm-Z.js";import"./FSRow-CY84yEQi.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
