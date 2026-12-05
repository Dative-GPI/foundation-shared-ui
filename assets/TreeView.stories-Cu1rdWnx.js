import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-DCShB-YT.js";import{F as r}from"./FSTreeView-CMr9-SYC.js";import{F as T}from"./FSCol-CW9w_jFJ.js";import{_ as t}from"./FSDivider-Ddabp1Nv.js";import{_}from"./FSIcon-BMPa4YUc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DqBrYnTa.js";import"./useBreakpoints-SI6kURv0.js";import"./useColors-DV2JO-RJ.js";import"./css-B95V08Qz.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./VList-BRiyuE7r.js";import"./index-BWWq-r2K.js";import"./transition-zT-vWVdu.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./border-BFSXOvKu.js";import"./density-SMNsfjKz.js";import"./rounded-D7XKqZwP.js";import"./router-zEdBB9lq.js";import"./variant-B2FcwuGG.js";import"./index-B_6q26Ko.js";import"./size-BeVhU3ol.js";import"./VImg-n3OB9Ox1.js";import"./index-UiRQittj.js";import"./VIcon-DENSUaUO.js";import"./VBtn-CEMYX4Vq.js";import"./group-D7Bet1N3.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./intersectionObserver-BEsCRQVN.js";import"./anchor-B8Qnrq2Q.js";import"./position-CYoph8Bw.js";import"./VProgressCircular-Cge7DoVz.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./VSelectionControl-DcqPXNMY.js";import"./VLabel-UyGS8-Mo.js";import"./filter-DuEF_Riv.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSRow-BRUz8C5e.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
