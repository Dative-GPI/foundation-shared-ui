import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-CBSP965r.js";import{F as n}from"./FSTreeView-C9_7NNpI.js";import{F as T}from"./FSCol-C6hAAl5_.js";import{_ as i}from"./FSDivider-PeXeu37P.js";import{_}from"./FSIcon-BX4CHYfq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DZ4iOeM7.js";import"./useBreakpoints-5qf3p28L.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./color-D1yWOD9O.js";import"./elevation-DcLv3nwd.js";import"./VList-BAgZ15fx.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./border-Dy1r9YLN.js";import"./density-2fyjpbgA.js";import"./rounded-CvjzUscB.js";import"./router-Bz2Ev0be.js";import"./variant-DDZTu_MN.js";import"./index-ALzfwDaQ.js";import"./size-BueL-okc.js";import"./VImg-CfkcXqpR.js";import"./index-CtBmc7AS.js";import"./VIcon-DdkXg_v-.js";import"./VBtn-B1elGo8u.js";import"./group-CgvxjNTS.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./position-DsqrBImv.js";import"./VProgressCircular-PvWtt3gy.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./VLabel-BOd7wQti.js";import"./filter-DVvxZtTd.js";import"./FSText-al-eTlJz.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSRow-BKKDkAVt.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
