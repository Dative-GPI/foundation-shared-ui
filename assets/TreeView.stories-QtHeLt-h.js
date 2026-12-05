import{ac as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-gJb_tfno.js";import{F as n}from"./FSTreeView-YfHXJtbN.js";import{F as T}from"./FSCol-CRfJNEao.js";import{_ as i}from"./FSDivider-CbuUWkMU.js";import{_}from"./FSIcon-B3gFqD9v.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DKJYbotu.js";import"./useBreakpoints-DqD-EefS.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./color-BISg-wJ0.js";import"./elevation-BemG7pDp.js";import"./VList-CRT9m3Bg.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./border-CAV1mT-d.js";import"./density-idTtANSd.js";import"./rounded-NYfqmRVi.js";import"./router-Dmv4gmX-.js";import"./variant-NANEeSka.js";import"./index-CDlFKbNm.js";import"./size-DClJ0Y2o.js";import"./VImg-C135ON4i.js";import"./index-B3ZgTeAF.js";import"./VIcon-C4B1HlwY.js";import"./VBtn-CKpCxvMr.js";import"./group-BiQ6MY7f.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./intersectionObserver-84nt5_EF.js";import"./anchor-CHd9m5zH.js";import"./position-DE4W2-UM.js";import"./VProgressCircular-Cb6PuPBj.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./VLabel-Csx90f7h.js";import"./filter-DEUA9sgD.js";import"./FSText-BnJiFy9S.js";import"./useSlots-CBOFDV7Z.js";import"./FSRow-INmIKFdh.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
