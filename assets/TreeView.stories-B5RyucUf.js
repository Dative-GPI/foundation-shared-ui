import{ac as S,ah as b,ao as F,ai as w,ak as a,b as e,B as G}from"./iframe-DYrOfB0-.js";import{F as n}from"./FSTreeView-CDAbBFHS.js";import{F as T}from"./FSCol-DmvFj65y.js";import{_ as i}from"./FSDivider-DnaPwTIY.js";import{_}from"./FSIcon-DBU9YXSn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-FzBjhKub.js";import"./useBreakpoints-By5wChpW.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./color-CDLOe4ns.js";import"./elevation-DyyD9Et5.js";import"./VList-B3TUcUEW.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./VDefaultsProvider-B55PBrFR.js";import"./border-BdGu89EY.js";import"./density-B5-Jnt1p.js";import"./rounded-CH54MlZ8.js";import"./router-J_LcR9uA.js";import"./variant-DJNjMTiY.js";import"./index-Qb3EliSM.js";import"./size-CwVR4NAN.js";import"./VImg-DWjBSeFs.js";import"./index-BAgk6rcu.js";import"./VIcon-By5JXaO3.js";import"./VBtn-DRvZMiqM.js";import"./group-Cjp5G90B.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./intersectionObserver-DA1T39dV.js";import"./anchor-CohdFJn6.js";import"./position-sziRq5Dg.js";import"./VProgressCircular-B-ztZj6o.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./VLabel-Dz5LA2CW.js";import"./filter-BLJ77kqS.js";import"./FSText-MVCHgY9z.js";import"./useSlots-rzjKwVv1.js";import"./FSRow-CngEgrH8.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
