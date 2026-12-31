import{ah as S,am as b,at as F,an as w,ap as a,b as e,B as G}from"./iframe-t61Uw_wq.js";import{F as n}from"./FSTreeView-De_e1npk.js";import{F as T}from"./FSCol-Cd028VgW.js";import{_ as i}from"./FSDivider-Di3KAhkh.js";import{_}from"./FSIcon-CIeoubGq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CASZ-SRY.js";import"./useBreakpoints-DEqbQhD1.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./color-DRizlGtg.js";import"./elevation-COjrnQjq.js";import"./VList-BzD1KLdY.js";import"./index-DlWtMRhC.js";import"./transition-BL3NSQLF.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./border-DdhkMj8F.js";import"./density-CJGqlnF4.js";import"./rounded-XVC80URW.js";import"./router-BjiUc8M1.js";import"./variant-CG48M_xs.js";import"./index-KQFaR_ET.js";import"./size-lrvAa6yI.js";import"./VImg-Bc5hCEoO.js";import"./index-r4WpFvsW.js";import"./VIcon-DVtzRvqD.js";import"./VBtn-x_HabsqW.js";import"./group-BwPnzogi.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./intersectionObserver-Bn79pqEF.js";import"./anchor-CTQBcaU-.js";import"./position-BDEi7PiC.js";import"./VProgressCircular-BXss7C5q.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./VLabel-i9L2j_qj.js";import"./filter-B7O8XgbZ.js";import"./FSText-nVm17Fai.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSRow-COLt22nu.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function h(r,u,V,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:f})=>[e(_,{icon:f.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const C=b(v,[["render",h]]),I=`<template>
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
