import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-Duwswhw1.js";import{F as n}from"./FSTreeView-DXu3f5s_.js";import{F as T}from"./FSCol-BiSBu27b.js";import{_ as i}from"./FSDivider-CYTn-9Y4.js";import{_}from"./FSIcon-BQceSjse.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DqV7sbr1.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./color-BQIPoXNI.js";import"./elevation-DG6H6SV0.js";import"./VList-BDJkS8Ko.js";import"./index-Cg95I4zE.js";import"./transition-v4NxO7R3.js";import"./VDefaultsProvider-B4tgowIR.js";import"./border-CmqdsQQ4.js";import"./density-CNnMn6h2.js";import"./rounded-DVdwWEfm.js";import"./router-C0fN-AED.js";import"./variant-DLNamOWj.js";import"./index-SRdjOBjP.js";import"./size-Bhstv1GU.js";import"./VImg-rfkyEeN7.js";import"./index-BMb19Gtn.js";import"./VIcon-9wuBKOGH.js";import"./VBtn-HwK00jf9.js";import"./group-BSMTx46e.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./intersectionObserver-Cz50ouP1.js";import"./anchor-rHcz60c2.js";import"./position-CdBOdUB1.js";import"./VProgressCircular-Q6l0bLoG.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./VLabel-CeWYnHPz.js";import"./filter-B0XVDhBO.js";import"./FSText-DXWjq02O.js";import"./useSlots-vaak-Ik_.js";import"./FSRow-CyEp6LcL.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
