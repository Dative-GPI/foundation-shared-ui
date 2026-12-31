import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-Bla3ysyI.js";import{F as n}from"./FSTreeView-BY7uSu5h.js";import{F as T}from"./FSCol-DWOHqMvw.js";import{_ as i}from"./FSDivider-gLepnCiM.js";import{_}from"./FSIcon-BDu9pm0c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-t2nLANo3.js";import"./useBreakpoints-C-_RovfE.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./color-C8tM1JjY.js";import"./elevation-DpnZQtOp.js";import"./VList-BfRKI9Mh.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./VDefaultsProvider-DThSxL_X.js";import"./border-DiVpHxB4.js";import"./density-Bkl6-puU.js";import"./rounded-BXn8TchD.js";import"./router-BMmDtuRO.js";import"./variant-BMW8ohfq.js";import"./index-BXs9pQTN.js";import"./size-SHR7cyV3.js";import"./VImg-DDoV2nby.js";import"./index-Dm-oDpf6.js";import"./VIcon-QyYTs4DH.js";import"./VBtn-COAJujYS.js";import"./group-hH3s0td-.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./intersectionObserver-jrYND8Ec.js";import"./anchor-HyqRjU46.js";import"./position-w9NNAjFt.js";import"./VProgressCircular-BO2luBtg.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./VLabel-BX9n1WbK.js";import"./filter-BkWlqLKv.js";import"./FSText-BSwaf2eJ.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSRow-BpQ6HypM.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
