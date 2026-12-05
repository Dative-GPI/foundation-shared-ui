import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-DRYd8-rE.js";import{F as r}from"./FSTreeView-B90HvjMk.js";import{F as T}from"./FSCol-DyMOPWAa.js";import{_ as t}from"./FSDivider-Dru8lwOF.js";import{_}from"./FSIcon-CKa2dZht.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-X4jPupJm.js";import"./useBreakpoints-BMjyCyED.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./color-CwN6KGm-.js";import"./elevation-qSDz8bRc.js";import"./VList-3jtpHTpd.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./border-C3aagDxB.js";import"./density--IXOrkWl.js";import"./rounded-D4gONot-.js";import"./router-B2aUiXPD.js";import"./variant-ytOc7xQC.js";import"./index-DqUDtr7i.js";import"./size-CUGKKYUk.js";import"./VImg-CEcwWO9q.js";import"./index-DVw7Hg4U.js";import"./VIcon-FY4CLpxi.js";import"./VBtn-DTJXET0X.js";import"./group-ChuQJhr4.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./intersectionObserver-tlzbhX34.js";import"./anchor-DcLjiaPz.js";import"./position-Dzay84tJ.js";import"./VProgressCircular-CzDIcpQs.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./VLabel-DHBCZRLN.js";import"./filter-Do-AjGua.js";import"./FSText-2XczAiWf.js";import"./useSlots-C-JOfHb7.js";import"./FSRow-C30c82we.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
