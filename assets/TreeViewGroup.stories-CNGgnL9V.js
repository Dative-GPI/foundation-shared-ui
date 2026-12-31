import{ah as $,c as D,am as h,an as d,ap as c,m as k,at as f,au as q,av as B,as as x,r as s,b as i,B as N}from"./iframe-Bg2LHfbk.js";import{F as T}from"./FSTreeViewField-B15HTBXc.js";import{_ as y}from"./FSIcon-DgVXcX6T.js";import{u as I}from"./useTreeView-CcwH_2EH.js";import{u as M}from"./useGroups-C812mUx-.js";import{F as O}from"./FSCol-B-fQlsqm.js";import{_ as g}from"./FSDivider-CepBM9S_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BfHY41PK.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./anchor-DE1dbtGr.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./transition-C5t6RN5C.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useRules-CuMqfMco.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./index-BL6Fe43C.js";import"./density-DbeSM5FU.js";import"./FSButton-IOjgFtgv.js";import"./FSText-BrIEZV9y.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./rounded-uxzZ7CDI.js";import"./index-CeMmhNdC.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./FSTreeView-CnEMRZjg.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VBtn-BJCouO8G.js";import"./group-CsIgG3wi.js";import"./position-Dk_ryqf2.js";import"./filter-BkIcJp1X.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSRadio-CFaiaPrZ.js";import"./FSMenu-COrbBVIu.js";import"./VMenu-BDO7gyAa.js";import"./composableFactory-CO8lbYrC.js";import"./pathCrumb-Db-cq5HI.js";import"./base-C5IwzoqL.js";const _=$({name:"FSTreeViewGroup",components:{FSTreeViewField:T,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=M(),a=D(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=I(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function j(e,r,t,m,l,a){return f(),d(T,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[q(B(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=h(_,[["render",j]]),A=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(O,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=h(A,[["render",E]]),z=`<template>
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
