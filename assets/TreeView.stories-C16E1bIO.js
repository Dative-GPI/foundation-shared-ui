import{ag as S,ah as b,ao as F,ai as w,ak as a,b as e,A as G}from"./iframe-oAv8dEFM.js";import{F as n}from"./FSTreeView-phT3mltA.js";import{F as T}from"./FSCol-Fo5HCwXK.js";import{_ as i}from"./FSDivider-CeT9rKyS.js";import{_}from"./FSIcon-BK3rZzTK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B8gu8hjI.js";import"./useBreakpoints-6lQKgfvh.js";import"./useColors-eGSZYKOI.js";import"./css-igWhbTIH.js";import"./color-LjPVRfow.js";import"./elevation-BULy9RU2.js";import"./VList-B5Y98ti5.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./VDefaultsProvider-De9HNF_A.js";import"./border-Cyp14hOr.js";import"./density-DpSC4mCc.js";import"./rounded-BiragKcv.js";import"./router-BGxYELLb.js";import"./variant-84WWR8Mc.js";import"./index-DsnIUS7s.js";import"./size-U9D4Kv4N.js";import"./VImg-C-KWeV-r.js";import"./index-BOvjl7Xe.js";import"./VIcon-BJBJIl9v.js";import"./VBtn-BueX1EAf.js";import"./group-BRDJEbRy.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./position-Du7vFPXD.js";import"./VProgressCircular-DNtaXojr.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./VLabel-DExzdbov.js";import"./filter-Bg__fOxl.js";import"./FSText-t5kZgSLR.js";import"./useSlots-ouNS1fsA.js";import"./FSRow-CRUcO92-.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
