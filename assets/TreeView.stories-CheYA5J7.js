import{aa as b,af as S,am as F,ag as w,ai as a,b as e,A as G}from"./iframe-m08o5kpZ.js";import{F as r}from"./FSTreeView-dIk1p-Q_.js";import{F as T}from"./FSCol-DAjYLgeg.js";import{_ as t}from"./FSDivider-Dbd6Y9bt.js";import{_}from"./FSIcon--LO4mLZP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BV6nlvdH.js";import"./useBreakpoints-DJoKUrd3.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./color-0cJ2hAOZ.js";import"./elevation-17sRFhIL.js";import"./VList-9d069jEf.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./border-BUoDaK1f.js";import"./density-ZsICmP2G.js";import"./rounded-Cm2f7gqg.js";import"./router-Cmqb5Smr.js";import"./variant-Dd6_Hvhf.js";import"./index-CT1GKIer.js";import"./size-BGGIitHm.js";import"./VImg-CzW4H3h-.js";import"./index-gl0j5S3a.js";import"./VIcon-D6xuc32a.js";import"./VBtn-Dv01Sm9K.js";import"./group-B6tj1D2u.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./intersectionObserver-DKEwcNCo.js";import"./anchor-DFSB0mSO.js";import"./position-CqAqlwdF.js";import"./VProgressCircular-Dez56JIs.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./VLabel-CZmQ-LkE.js";import"./filter-B3U5fa-p.js";import"./FSText-CgOKhj6k.js";import"./useSlots-BVLtknpd.js";import"./FSRow-B-YPupWd.js";const v=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function g(n,u,f,h,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(v,[["render",g]]),I=`<template>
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
