import{af as S,ak as b,ar as F,al as w,an as a,b as e,B as G}from"./iframe-B2tmmtrZ.js";import{F as n}from"./FSTreeView-BW9Oi6ke.js";import{F as T}from"./FSCol-BZAyVGY5.js";import{_ as i}from"./FSDivider-N1Ycm3Ts.js";import{_}from"./FSIcon-NesiT0Qb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BXQ5aJwA.js";import"./useBreakpoints-BgKkZEs2.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./VList-DYNuLI4W.js";import"./index-D3lThSxs.js";import"./transition-DaW3Ir8g.js";import"./VDefaultsProvider-BhzperQm.js";import"./border-PimBN43Z.js";import"./density-B3qsT9f1.js";import"./rounded-B7yX6N47.js";import"./router-C8Wtp_U4.js";import"./variant-CO6FEdyG.js";import"./index-D_wKekIb.js";import"./size-IRir-LdZ.js";import"./VImg-Dvfij_oL.js";import"./index-C2k4QwqR.js";import"./VIcon-CL07pHB2.js";import"./VBtn-DvtzVRRj.js";import"./group-B7j21ldN.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./intersectionObserver-BrlPWFk0.js";import"./anchor-Bog-mXrk.js";import"./position-BagPsdaV.js";import"./VProgressCircular-B96aqRDH.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./VLabel-Bp3pqAvw.js";import"./filter-CKZauTYl.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSRow-D6vQm9fv.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,f,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),h=`<template>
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
`,be={title:"Shared/Components/TreeView",component:n,args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Child of group 1",parentId:0}]},tags:["autodocs"],argTypes:{}},o={},t={render:()=>G(I),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},Fe=["Default","Variations"];var m,p,s;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(TreeViewVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewVariationsSource } } }
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{o as Default,t as Variations,Fe as __namedExportsOrder,be as default};
