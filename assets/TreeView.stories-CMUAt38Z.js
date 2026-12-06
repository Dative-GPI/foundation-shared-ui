import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-DbScePhi.js";import{F as n}from"./FSTreeView-D4ufyGlr.js";import{F as T}from"./FSCol-CKZq2EvR.js";import{_ as i}from"./FSDivider-0BHQj8cp.js";import{_}from"./FSIcon-wxqPtTHy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CwWJAzCZ.js";import"./useBreakpoints-CRuIxWVI.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./color-C3mQ4Jzq.js";import"./elevation-BrfciMWJ.js";import"./VList-DcI0WT_M.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./VDefaultsProvider-DsF6priO.js";import"./border-Cf6HGaa6.js";import"./density-DMBPOIZc.js";import"./rounded-lfFEd5Ga.js";import"./router-BkDkTpUB.js";import"./variant-CB4J1Ndf.js";import"./index-loGY-G00.js";import"./size-Dkp-BpgF.js";import"./VImg-DyQAr-SV.js";import"./index-BZ2Mj75K.js";import"./VIcon-De6Wyq1X.js";import"./VBtn-BKDzlutA.js";import"./group-DKKhCp81.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./intersectionObserver-ze4CBjuC.js";import"./anchor-C1eEl0Tq.js";import"./position-51JjL6OW.js";import"./VProgressCircular-CAc1zZbz.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./VLabel-DrK9rMMS.js";import"./filter-NGZk1QP9.js";import"./FSText-DzRySWY-.js";import"./useSlots-B0rU1NU8.js";import"./FSRow-KxCttluq.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
