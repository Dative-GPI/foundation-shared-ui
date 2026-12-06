import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-Bao-OUmR.js";import{F as n}from"./FSTreeView-CVLH8yWm.js";import{F as T}from"./FSCol-SbtrZ6o0.js";import{_ as i}from"./FSDivider-D4W_Xgef.js";import{_}from"./FSIcon-DqizC1PF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-OcbnccS_.js";import"./useBreakpoints-DDDHtjoh.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./color-DI0vkQ8V.js";import"./elevation-Dkr9eXxt.js";import"./VList-C3i2hOlZ.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./border-DA_O84aK.js";import"./density-CN0LT2zM.js";import"./rounded-Cd5QwxpS.js";import"./router-CvR4Pr1D.js";import"./variant-B5ExPrKg.js";import"./index-Cpy24sHI.js";import"./size-C7C4LaU-.js";import"./VImg-CQioRkJR.js";import"./index-BZl4WbYa.js";import"./VIcon-Cn-eaUuZ.js";import"./VBtn-CtVQTpLJ.js";import"./group-DkLTWEKd.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./intersectionObserver-DGaMNDBi.js";import"./anchor-BrmyqoI7.js";import"./position-Bgxxz9fE.js";import"./VProgressCircular-Chfbgu5C.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./VLabel-zSl7MVbt.js";import"./filter-Bpso-QQ9.js";import"./FSText-CukNoJWl.js";import"./useSlots-CUugBx_z.js";import"./FSRow-CuOoJEzT.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
