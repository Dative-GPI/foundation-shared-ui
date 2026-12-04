import{aa as b,ag as S,an as F,ah as w,aj as a,b as e,A as G}from"./iframe-B-aTjdgU.js";import{F as r}from"./FSTreeView-C4iBoMK1.js";import{F as T}from"./FSCol-CbFaK-Y1.js";import{F as t}from"./FSDivider-Cynm0nSi.js";import{F as v}from"./FSIcon-kYxhQpBa.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DZ-LUQqf.js";import"./useBreakpoints-BUlwDCMl.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./color-CmU1hPGL.js";import"./elevation-CvGBrAyr.js";import"./VList-BmS6QnvY.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./border-DxaGyx2f.js";import"./density-CdvoM63E.js";import"./rounded-Da_MCWre.js";import"./router-4VCx4_Ap.js";import"./variant-BIa0M5zm.js";import"./index-CE-Aj58t.js";import"./size-DBAVtyfh.js";import"./VImg-PXy5QiD8.js";import"./index-X_8bFy3h.js";import"./VIcon-pB5lRje4.js";import"./VDivider-DuSw4jFg.js";import"./VBtn-lhwc0ATv.js";import"./group-DXpaBL_F.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./intersectionObserver-DeAXVn_K.js";import"./anchor-CUFzslut.js";import"./position-0YWoewom.js";import"./VProgressCircular-BVXw5LOz.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./VLabel-B-9cqiXH.js";import"./filter-WQ6XVx5a.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSRow-CA_gLnG8.js";const g=b({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(n,u,f,_,D,$){return F(),w(T,null,{default:a(()=>[e(r,{width:"100%",items:n.items},{prepend:a(({item:V})=>[e(v,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"]),e(t),e(r,{items:n.items},null,8,["items"])]),_:1})}const C=S(g,[["render",h]]),I=`<template>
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
`,Fe={title:"Shared/Components/TreeView",component:r,tags:["autodocs"],argTypes:{}},i={args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]}},o={render:()=>G(C),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},we=["Default","Variations"];var m,p,s;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    items: [
      { id: 0, label: "Group 1", icon: "mdi-account" },
      { id: 1, label: "Group 2" },
      { id: 2, label: "Child of group 1", parentId: 0 }
    ]
  }
}`,...(s=(p=i.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,d,c;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(c=(d=o.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{i as Default,o as Variations,we as __namedExportsOrder,Fe as default};
