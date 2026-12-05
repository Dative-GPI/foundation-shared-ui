import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-CqaQTXhi.js";import{F as r}from"./FSTreeView-ZaJhOekz.js";import{F as T}from"./FSCol-Cwu5D1SH.js";import{_ as t}from"./FSDivider-BcLxpHxi.js";import{_}from"./FSIcon-BsqnJI98.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Cn4ADndb.js";import"./useBreakpoints-7I0ayDPc.js";import"./useColors-CW83VpO0.js";import"./css-CTi5GDz8.js";import"./color-uQlCN3pX.js";import"./elevation-DTU_jagA.js";import"./VList-CtI1gibM.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./border-BjmTW0h-.js";import"./density-HjwagAH_.js";import"./rounded-DuTI7A7b.js";import"./router-D6I3ueXX.js";import"./variant-CpBki0WJ.js";import"./index-CMGC8Mb5.js";import"./size-DyCck3zO.js";import"./VImg-Cp6dxyK8.js";import"./index-Cqbt-H4n.js";import"./VIcon-DOwf5xO9.js";import"./VBtn-BqhmqllD.js";import"./group-CV58SCwO.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./intersectionObserver-BbWUxd57.js";import"./anchor-ubzqal2j.js";import"./position-Dbqmfta8.js";import"./VProgressCircular-Bj1JBNa6.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./VLabel-B1MvBBM5.js";import"./filter-_3Z7BdRK.js";import"./FSText-D37cMHUP.js";import"./useSlots-j8gPBmhn.js";import"./FSRow-KyG-G4t4.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
`,Se={title:"Shared/Components/TreeView",component:r,tags:["autodocs"],argTypes:{}},o={args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},i={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},Fe=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
}`,...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,d,c;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(c=(d=i.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{o as Default,i as Variations,Fe as __namedExportsOrder,Se as default};
