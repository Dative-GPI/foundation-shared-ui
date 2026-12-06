import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-BH4-ANPI.js";import{F as n}from"./FSTreeView-D5wccZNj.js";import{F as T}from"./FSCol-DN5hATBE.js";import{_ as i}from"./FSDivider-D5dmnqd8.js";import{_}from"./FSIcon-BychSWsL.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DQw6XwiG.js";import"./useBreakpoints-C_4cc6EY.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./color-CVWm3h_d.js";import"./elevation-D74fCQWm.js";import"./VList-BfbOr7JR.js";import"./index-B-Qutnfi.js";import"./transition-DVqul4Lb.js";import"./VDefaultsProvider-DbarXfNY.js";import"./border-fdcCeNVY.js";import"./density-ByJsg2Df.js";import"./rounded-Bn7wwJ26.js";import"./router-DMfhxDrR.js";import"./variant-CApI8qPr.js";import"./index-DWfEsNbz.js";import"./size-BHwM4Oob.js";import"./VImg-CLc_QuuD.js";import"./index-TzuLTxkm.js";import"./VIcon-0QF0XkUq.js";import"./VBtn-L89h7UfE.js";import"./group-BP4wtDAl.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./position-BS7OmHWJ.js";import"./VProgressCircular-C61OlY_a.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./VSelectionControl-CeGilEh2.js";import"./VLabel-B2MRPALN.js";import"./filter-DRj73PIy.js";import"./FSText-D6D59gb_.js";import"./useSlots-DXLDqfrS.js";import"./FSRow-CYsqV3ei.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
