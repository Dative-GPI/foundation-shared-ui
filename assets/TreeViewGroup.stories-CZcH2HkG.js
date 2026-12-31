import{ah as $,c as D,am as h,an as d,ap as c,m as k,at as f,au as q,av as B,as as x,r as s,b as i,B as N}from"./iframe-QyqT_2C4.js";import{F as T}from"./FSTreeViewField-BKYcl4ah.js";import{_ as y}from"./FSIcon-DWFB6_mQ.js";import{u as I}from"./useTreeView-Czusgh5j.js";import{u as M}from"./useGroups-B2k5ozNw.js";import{F as O}from"./FSCol-DMOCFiX8.js";import{_ as g}from"./FSDivider-7h8uJh5O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRow-xJ-qW8-Z.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSRouterLink-5sxPwtsQ.js";import"./useColors-ZRmFGePm.js";import"./VProgressCircular-BqwXfPEn.js";import"./color-D9QnzjdJ.js";import"./intersectionObserver-1kdTzm0k.js";import"./size-DIT7cU7l.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./anchor-Dyu46PMu.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./transition-CjAUwc8X.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./index-BJpyORQ1.js";import"./density-Dcin4X7K.js";import"./FSButton-YORmWKyJ.js";import"./FSText-D3E8ajF9.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./rounded-DV--YyXZ.js";import"./index-7uazTp-I.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSTreeView-DAiRstIs.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VBtn-BKA0HRFs.js";import"./group-Cl8bIyWd.js";import"./position-BaCKu1Px.js";import"./filter-BZY3XmcU.js";import"./FSFadeOut-DspUgE_n.js";import"./FSRadio-CUa_SBQR.js";import"./FSMenu-C42rPyRc.js";import"./VMenu-BMC8dCZK.js";import"./composableFactory-C8FDmN3y.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Cy2IbiE0.js";const _=$({name:"FSTreeViewGroup",components:{FSTreeViewField:T,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=M(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=I(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function j(e,r,t,m,l,a){return f(),d(T,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(B(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=h(_,[["render",j]]),A=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(O,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=h(A,[["render",E]]),z=`<template>
  <FSCol>
    <FSTreeViewGroup
      :label="$tr('ui.examples.group', 'Group')"
      v-model="value1"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-multiple-selection', 'Group with multiple selection')"
      :multiple="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTreeViewGroup
      :label="$tr('ui.examples.group-with-sawn-branch', 'Group with sawn branch')"
      exclude="12"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "TreeViewGroupVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string | null>(null);

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,pr={title:"Core/Components/TreeViews/TreeViewGroup",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Group"}},p={render:()=>N(P),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},ur=["Default","Variations"];var v,w,G;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Group"
  }
}`,...(G=(w=n.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var b,S,F;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}`,...(F=(S=p.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{n as Default,p as Variations,ur as __namedExportsOrder,pr as default};
