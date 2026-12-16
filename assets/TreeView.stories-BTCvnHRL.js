import{af as S,ak as b,ar as F,al as w,an as a,b as e,B as G}from"./iframe-N_eZX91G.js";import{F as n}from"./FSTreeView-DQeDlrU0.js";import{F as T}from"./FSCol-Bs5xjseE.js";import{_ as i}from"./FSDivider-ByHA7SN3.js";import{_}from"./FSIcon-CWXYB0Ys.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Bi3O1pRM.js";import"./useBreakpoints-YVsobryZ.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./color-CcxwSv-O.js";import"./elevation-Bc4__Yqa.js";import"./VList-sLt6pqW9.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./border-UxPqMvk7.js";import"./density-CGzq8DKi.js";import"./rounded-sbOa14q5.js";import"./router-CNMQSaeg.js";import"./variant-9VfTcORH.js";import"./index-BxcPz0vl.js";import"./size-t5A3ubR6.js";import"./VImg-CaTLa4no.js";import"./index-B9wc0nUu.js";import"./VIcon-D9X-vKoW.js";import"./VBtn-B0R88T3D.js";import"./group-DGuShm_D.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./intersectionObserver-BiGmHNAq.js";import"./anchor-D411j8ez.js";import"./position-DiOTyEgo.js";import"./VProgressCircular-CFEaSesD.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./VLabel-6P2145jJ.js";import"./filter-DBFYps9W.js";import"./FSText-BdWKA7sD.js";import"./useSlots-BQMmUBEX.js";import"./FSRow-Cr7N7pe6.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,f,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),h=`<template>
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
`,be={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},Fe=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,Fe as __namedExportsOrder,be as default};
