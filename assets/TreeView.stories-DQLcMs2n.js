import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-D-Lm1ZSB.js";import{F as r}from"./FSTreeView-QvFtDRss.js";import{F as T}from"./FSCol-Dhfbj6jn.js";import{_ as t}from"./FSDivider-DH1eAgzW.js";import{_}from"./FSIcon-3DroAcs3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CEftw9S3.js";import"./useBreakpoints-BDWaL2c-.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./color-Dn05MXIw.js";import"./elevation-fU45MskV.js";import"./VList-B-h5USn-.js";import"./index-DTDTfZix.js";import"./transition-oDenVfbm.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./border-_jP9IVAV.js";import"./density-CLLpncyX.js";import"./rounded-CtzIO5kl.js";import"./router-B8aW_YU5.js";import"./variant-Ce_A6UMl.js";import"./index-5TXHSCBV.js";import"./size-DpIwAbtt.js";import"./VImg-iUNtCste.js";import"./index-DmbtDRSw.js";import"./VIcon-Ni5f6OF3.js";import"./VBtn-Dz3g9vOj.js";import"./group-D50vDqz0.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./intersectionObserver-Dh3z5og5.js";import"./anchor-RG79y_xj.js";import"./position-y70WVV6i.js";import"./VProgressCircular-2GgbkSvj.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./VLabel-VnTgF_Sj.js";import"./filter-7snlkHr5.js";import"./FSText-KUhZRMY_.js";import"./useSlots-CGiAkX1m.js";import"./FSRow-BbuXmPKh.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
