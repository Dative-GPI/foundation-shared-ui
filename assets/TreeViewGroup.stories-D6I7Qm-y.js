import{ap as $,c as U,aw as T,ax as d,az as c,m as k,aD as f,aE as q,aF as x,aC as B,r as s,b as i,B as N}from"./iframe-DE0PSNpF.js";import{F as h}from"./FSTreeViewField-z5lkUneE.js";import{_ as C}from"./FSIcon-D691SAmY.js";import{u as E}from"./useTreeView-CuDxoXcU.js";import{u as I}from"./useGroups-DJHI1F2g.js";import{F as M}from"./FSCol-SFln5q6S.js";import{_ as g}from"./FSDivider-_22DEC3e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./index-MUeCrDeF.js";import"./density-D8tUBPLx.js";import"./FSButton-C8y4Fd45.js";import"./FSText-BHJjQfdE.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./FSTreeView-Bc6reVCf.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VBtn-DKRmqglV.js";import"./group-MUhr319V.js";import"./position-BY71hR0B.js";import"./filter-DjxJzCZx.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSRadio-B_PkJHwQ.js";import"./FSMenu-CVtC-E_d.js";import"./VMenu-BeNx_Y0H.js";import"./composableFactory-C5I9e1F_.js";import"./pathCrumb-Db-cq5HI.js";import"./base-DETXzOHY.js";const O=$({name:"FSTreeViewGroup",components:{FSTreeViewField:h,FSIcon:C},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=I(),a=U(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(D=>D.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:y}=E(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:y}}});function _(e,r,t,m,l,a){return f(),d(h,k({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(C,{key:0},{default:c(()=>[q(x(o.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=T(O,[["render",_]]),j=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function z(e,r,t,m,l,a){return f(),d(M,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const A=T(j,[["render",z]]),P=`<template>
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
`,ur={title:"Core/Components/TreeViews/TreeViewGroup",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},p={args:{label:"Group"}},n={render:()=>N(A),parameters:{controls:{disable:!0},docs:{source:{code:P}}}},mr=["Default","Variations"];var w,v,G;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Group"
  }
}`,...(G=(v=p.parameters)==null?void 0:v.docs)==null?void 0:G.source}}};var b,S,F;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}`,...(F=(S=n.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{p as Default,n as Variations,mr as __namedExportsOrder,ur as default};
