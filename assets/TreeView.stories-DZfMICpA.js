import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-CkC45jAy.js";import{F as n}from"./FSTreeView-CPeoOWVs.js";import{F as T}from"./FSCol-DTldi-Hq.js";import{_ as i}from"./FSDivider-ChFI4fu3.js";import{_}from"./FSIcon-B99MOAiC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B1eMTG5o.js";import"./useBreakpoints-CkGckYhj.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./color-CeUo9Cvb.js";import"./elevation-Bxu9WcxU.js";import"./VList-CyfPbjDy.js";import"./index-BP3LWmJf.js";import"./transition-BAHyRWKk.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./border-SOpmvUX3.js";import"./density-D_Y6eBsA.js";import"./rounded-C57XKifA.js";import"./router-CQxsOXnD.js";import"./variant-Bdbixva5.js";import"./index-B_wRhrLL.js";import"./size-Dpp-Nah2.js";import"./VImg-B0nrH3ec.js";import"./index-eEZOnZF6.js";import"./VIcon-CdtM-kKo.js";import"./VBtn-BtAEmVpa.js";import"./group-Ccn3b0dJ.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./intersectionObserver-B0Nx4cg7.js";import"./anchor-tFamw4V2.js";import"./position-BrqkQ36v.js";import"./VProgressCircular-By3910Lh.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./VLabel-BxoJ80u_.js";import"./filter-FKtfzr6C.js";import"./FSText-DmbNpsZA.js";import"./useSlots-CKYINoUb.js";import"./FSRow-CfxGF3lD.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
