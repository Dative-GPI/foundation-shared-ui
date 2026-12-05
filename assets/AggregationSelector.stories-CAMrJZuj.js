import{ac as b,c as B,ah as v,ai as T,m as h,ao as _,r as W,ak as k,b as q,A as O,a9 as x}from"./iframe-BWkz3moe.js";import{_ as $}from"./FSAutocompleteField-BijwgETZ.js";import{f as s}from"./chartsTools-CeCGWR5j.js";import{g as D}from"./enumTools-BEsapygt.js";import{A as p}from"./charts-CcTvxvUc.js";import{c as I}from"./vueWarnings-D2VQP13x.js";import{F as N}from"./FSCol-DNgwMTem.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-0fyPEmfD.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSRow-BVT90Aq6.js";import"./css-DthV2IIm.js";import"./useColors-BZLP6eyM.js";import"./FSButton-BWu-75nM.js";import"./FSRouterLink-BKlGeId2.js";import"./FSText-C8cGhKZA.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./FSCard-x9TF_mlB.js";import"./VProgressCircular-7Xm89zxN.js";import"./intersectionObserver-C_gYZRgl.js";import"./attrs-MHE5gvkP.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-CxnwP1z-.js";import"./transition-Du38m7OC.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bd-Te2RF.js";import"./FSDialogMenu-CzsSacQ0.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./dialog-transition-S0c_ghjs.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./VSlideGroup-CdRwRqKp.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./filter-DHS_4-1c.js";import"./applications-WAjZkOx7.js";const U=b({name:"FSAggregationSelector",components:{FSAutocompleteField:$},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:B(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:s(r)})):D(p).filter(r=>r.value!==p.None).map(r=>({id:r.value,label:s(r.value)})))}}});function L(e,t,r,w,C,E){return _(),T($,h({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const F=v(U,[["render",L]]),K=b({name:"AggregationSelectorVariations",setup(){return{value:W(null)}}});function M(e,t,r,w,C,E){return _(),T(N,null,{default:k(()=>[q(F,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const P=v(K,[["render",M]]),R=`<template>
  <FSCol>
    <FSAggregationSelector
      v-model="value"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";

export default defineComponent({
  name: "AggregationSelectorVariations",
  setup() {
    const value = ref<AggregationType | null>(null);

    return {
      value
    };
  }
});
<\/script>
`;x();const{expect:l}=__STORYBOOK_MODULE_TEST__,ur={title:"Shared/Components/Selects/AggregationSelector",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{}},a={render:()=>O(P),parameters:{controls:{disable:!0},docs:{source:{code:R}}}};let m;const n={args:{modelValue:p.Sum},beforeEach:()=>(m=I(),m.restore),play:async({canvas:e})=>{await l(await e.findByText("Sum")).toBeVisible(),await l(m.messages()).toEqual([])}},gr=["Default","Variations","Selected"];var u,g,c;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {}
}`,...(c=(g=o.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};var d,f,S;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(S=(f=a.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var V,A,y;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    modelValue: AggregationType.Sum
  },
  beforeEach: () => {
    selectedWarnings = captureVueWarnings();
    return selectedWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Sum")).toBeVisible();
    await expect(selectedWarnings.messages()).toEqual([]);
  }
}`,...(y=(A=n.parameters)==null?void 0:A.docs)==null?void 0:y.source}}};export{o as Default,n as Selected,a as Variations,gr as __namedExportsOrder,ur as default};
