import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-DMYeYGUI.js";import{F as n}from"./FSTreeView-Iy-lpjzj.js";import{F as T}from"./FSCol-BAoOJJGY.js";import{_ as i}from"./FSDivider-BhDXGxi3.js";import{_}from"./FSIcon-BOJAtHr8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CQtu96Rq.js";import"./useBreakpoints-BF_J-0dC.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./color-pvObJoDH.js";import"./elevation-yPmQR0yC.js";import"./VList-FIqIgGLx.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./border-BD0_9vYZ.js";import"./density-bXHmPrqM.js";import"./rounded-BH-_3Qwa.js";import"./router-DbTamx6a.js";import"./variant-B6DrS7vZ.js";import"./index-BSYlTBKE.js";import"./size-CWiToH8d.js";import"./VImg-DJXOUpAT.js";import"./index-ChzSqQ1s.js";import"./VIcon-BdErpwYE.js";import"./VBtn-CrDp_ciy.js";import"./group-wHAUaqiu.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./intersectionObserver-CPraYNp9.js";import"./anchor-BY-X7c2p.js";import"./position-DfA27yTV.js";import"./VProgressCircular-tUgnyFMv.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./VLabel-A79vZljK.js";import"./filter-DTMpn49F.js";import"./FSText-DtkbyUf5.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSRow-C_o03QhH.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},we=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,we as __namedExportsOrder,Fe as default};
