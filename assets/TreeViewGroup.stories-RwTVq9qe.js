import{ag as $,c as k,ah as h,ai as d,ak as c,m as q,ao as f,ap as D,aq as B,an as x,r as s,b as i,B as N}from"./iframe-DbScePhi.js";import{F as T}from"./FSTreeViewField-BEIMF_i7.js";import{_ as y}from"./FSIcon-wxqPtTHy.js";import{u as I}from"./useTreeView-COdjb3n2.js";import{u as M}from"./useGroups-CckpfXZb.js";import{F as O}from"./FSCol-CKZq2EvR.js";import{_ as g}from"./FSDivider-0BHQj8cp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSRouterLink-TpoWe-yy.js";import"./useColors-DZetX1di.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./FSTextField-DAhXrncv.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./useRules-Cw6e8bKE.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./index-BdAzZl9u.js";import"./density-DMBPOIZc.js";import"./FSButton-NYV3j1zR.js";import"./FSText-DzRySWY-.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./FSCheckbox-BSVS-zvf.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./FSTreeView-D4ufyGlr.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VBtn-BKDzlutA.js";import"./group-DKKhCp81.js";import"./position-51JjL6OW.js";import"./filter-NGZk1QP9.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSRadio-CElRSnBQ.js";import"./FSMenu-B9kr3fTe.js";import"./VMenu-WJAo7GY6.js";import"./composableFactory-P9GjfhWc.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Bhl0EBuN.js";const _=$({name:"FSTreeViewGroup",components:{FSTreeViewField:T,FSIcon:y},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:t,fetching:m,entities:l}=M(),a=k(()=>e.exclude?l.value.filter(V=>V.id!==e.exclude&&!V.path.some(U=>U.id===e.exclude)):l.value),o=()=>t({...e.groupFilters}),{onUpdate:C}=I(a,[()=>e.groupFilters],r,o);return{props:e,fetchingGroups:m,groups:a,onUpdate:C}}});function j(e,r,t,m,l,a){return f(),d(T,q({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":c(({item:o})=>[o.icon?(f(),d(y,{key:0},{default:c(()=>[D(B(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const u=h(_,[["render",j]]),A=$({name:"TreeViewGroupVariations",setup(){const e=s(null),r=s([]),t=s(null);return{value1:e,value2:r,value3:t}}});function E(e,r,t,m,l,a){return f(),d(O,null,{default:c(()=>[i(u,{label:e.$tr("ui.examples.group","Group"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=o=>e.value1=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-multiple-selection","Group with multiple selection"),multiple:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=o=>e.value2=o)},null,8,["label","modelValue"]),i(g),i(u,{label:e.$tr("ui.examples.group-with-sawn-branch","Group with sawn branch"),exclude:"12",modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=o=>e.value3=o)},null,8,["label","modelValue"])]),_:1})}const P=h(A,[["render",E]]),z=`<template>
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
`,nr={title:"Core/Components/TreeViews/TreeViewGroup",component:u,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{label:"Group"}},p={render:()=>N(P),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},pr=["Default","Variations"];var w,v,G;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    label: "Group"
  }
}`,...(G=(v=n.parameters)==null?void 0:v.docs)==null?void 0:G.source}}};var b,S,F;p.parameters={...p.parameters,docs:{...(b=p.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(TreeViewGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TreeViewGroupVariationsSource } } }
}`,...(F=(S=p.parameters)==null?void 0:S.docs)==null?void 0:F.source}}};export{n as Default,p as Variations,pr as __namedExportsOrder,nr as default};
