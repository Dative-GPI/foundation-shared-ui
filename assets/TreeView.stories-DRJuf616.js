import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-BuabV4aR.js";import{F as n}from"./FSTreeView-DaHoJk39.js";import{F as T}from"./FSCol-6ZnQ5Nna.js";import{_ as i}from"./FSDivider-DWQAndu2.js";import{_}from"./FSIcon-L7xyclwD.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BORkIKyP.js";import"./useBreakpoints-CHtCcuGl.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./color-B3ryLaME.js";import"./elevation-liCdYPpd.js";import"./VList-B6xhISWx.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./border-PFnq0NGN.js";import"./density-CJI9eDgw.js";import"./rounded-CqJzQq8w.js";import"./router-DpLTZfLb.js";import"./variant-lvU1d9u-.js";import"./index-CIX_40UB.js";import"./size-CgWW4P6j.js";import"./VImg-DWFuitYq.js";import"./index-LqNL-8N0.js";import"./VIcon-CYeE684j.js";import"./VBtn-DTIzzUqs.js";import"./group-BZuwE2X-.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./intersectionObserver-BGzEi87u.js";import"./anchor-0sdB4fbN.js";import"./position-CdSEfbkM.js";import"./VProgressCircular-CEAjdkQu.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./VLabel-DfLRbPfk.js";import"./filter-B0yeQYV1.js";import"./FSText-DyAHu9ZO.js";import"./useSlots-CXGi5-BT.js";import"./FSRow-YYPS-wX9.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
