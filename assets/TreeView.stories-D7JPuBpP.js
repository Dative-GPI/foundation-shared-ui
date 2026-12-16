import{af as S,ak as b,ar as F,al as w,an as a,b as e,B as G}from"./iframe-DroBzPkr.js";import{F as n}from"./FSTreeView-DqLOyKph.js";import{F as T}from"./FSCol-Dz7iMIFH.js";import{_ as i}from"./FSDivider-CdC3nMxj.js";import{_}from"./FSIcon-BgZN47n8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DTQnvU58.js";import"./useBreakpoints-CJdN3H02.js";import"./useColors-C-alLrGn.js";import"./css-CJa-9T-X.js";import"./color-Do4nOKER.js";import"./elevation-137tbTUW.js";import"./VList-ChzKVL4j.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./border-DCdEYbwJ.js";import"./density-BKysrYra.js";import"./rounded-OxW_wOKs.js";import"./router-RYvRcL8K.js";import"./variant-CUfRobz_.js";import"./index-Dx5SifRc.js";import"./size-CkgZIkpb.js";import"./VImg-CHM_4w1w.js";import"./index-D_n6BQb4.js";import"./VIcon-D5wfO4vS.js";import"./VBtn-Btl1U1AR.js";import"./group-BQOGo2Sd.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./intersectionObserver-Db-64NSk.js";import"./anchor-DH_rRwF3.js";import"./position-C8ZZ-NH1.js";import"./VProgressCircular-BJkWZ1-h.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./VLabel-D81aA4U9.js";import"./filter-CdvWW0FL.js";import"./FSText-vgHZ-RwU.js";import"./useSlots-DgjIzSMg.js";import"./FSRow-BGc1z4Ma.js";const v=S({name:"TreeViewVariations",setup(){return{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"]}}});function C(r,u,f,g,D,$){return F(),w(T,null,{default:a(()=>[e(n,{width:"100%",items:r.items},{prepend:a(({item:V})=>[e(_,{icon:V.icon},null,8,["icon"])]),_:1},8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"]),e(i),e(n,{items:r.items},null,8,["items"])]),_:1})}const I=b(v,[["render",C]]),h=`<template>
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
