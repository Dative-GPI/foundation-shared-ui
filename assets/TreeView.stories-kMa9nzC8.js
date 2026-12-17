import{ag as S,al as b,as as F,am as w,ao as a,b as e,B as G}from"./iframe-CHdT1Dsh.js";import{F as n}from"./FSTreeView-4NouB40Q.js";import{F as T}from"./FSCol-TykoByYv.js";import{_ as i}from"./FSDivider-Bm8htLy0.js";import{_}from"./FSIcon-CVpC2YIh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DV8SqFEO.js";import"./useBreakpoints-DPNULOQ8.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./color-DRFkTEW5.js";import"./elevation-CjaLGctB.js";import"./VList-D899alZ5.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./VDefaultsProvider-Ddjv852W.js";import"./border-dd7fQwHN.js";import"./density-nJawhpsL.js";import"./rounded-CgkkBhiK.js";import"./router-BJ_66DnL.js";import"./variant-CusdPm6l.js";import"./index-YDQUipiA.js";import"./size-BDsGud4c.js";import"./VImg-yNZvnhdu.js";import"./index-BK0plS3N.js";import"./VIcon-B6j4Vz2Z.js";import"./VBtn-fB5XO2VI.js";import"./group-BLl2H1a5.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./anchor-B4n-pRPM.js";import"./position-C1zCGCsn.js";import"./VProgressCircular-Dg1_B1gU.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./VLabel-Cv-ZJtce.js";import"./filter-sc8W92y7.js";import"./FSText-jkujOz3O.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSRow-C4Mzg3R8.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,V,h,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),g=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:g}}}},we=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,we as __namedExportsOrder,Fe as default};
