import{ai as S,an as b,au as F,ao as w,aq as a,b as e,B as G}from"./iframe-BZsqeLBb.js";import{F as n}from"./FSTreeView-CUmhjeB7.js";import{F as T}from"./FSCol-8MuK0pJp.js";import{_ as i}from"./FSDivider-B2NNN02R.js";import{_}from"./FSIcon-DWZ01_in.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BpOhitlN.js";import"./useBreakpoints-Bqv-NghI.js";import"./useColors-DeJ_VLVt.js";import"./css-BAeeQ7f6.js";import"./color-BCnpn5Lp.js";import"./elevation-Bw2bGvmO.js";import"./VList-CxKEJCWT.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./VDefaultsProvider-D4zO_1do.js";import"./border-BlNtXuF2.js";import"./density-C-i1mD14.js";import"./rounded-CFzkBKl-.js";import"./router-B8xzW6ez.js";import"./variant-C0drAuqY.js";import"./index-vtpbm-lE.js";import"./size-CEsXzqhL.js";import"./VImg-BIJCW5vd.js";import"./index-CZwCX5d2.js";import"./VIcon-Ca1xMDHy.js";import"./VBtn-USpZVull.js";import"./group-Demk1ZbX.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./position-ot15ofnr.js";import"./VProgressCircular-D8NyXSEG.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./VLabel-C_FSsjRk.js";import"./filter-Br4YL1b9.js";import"./FSText-DdvOEDfn.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSRow-vPS4VLa_.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),h=`<template>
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
`,we={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},Ge=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,Ge as __namedExportsOrder,we as default};
