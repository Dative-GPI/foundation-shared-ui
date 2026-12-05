import{ag as V,c as w,ah as y,ai as v,m as B,ao as b,r as k,ak as E,b as O,A as h,a9 as q}from"./iframe-CTGJ999y.js";import{_ as T}from"./FSAutocompleteField-qMRBIEg8.js";import{f as p}from"./chartsTools-BrmApkgK.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-CyzNIZtc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-CYopNG-l.js";import"./FSTextField-seKhnypE.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSpan-DjgYHPTN.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useColors-DMbWQhWE.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CsDV6v7V.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./dialog-transition-DKwObtlr.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./VSlideGroup-Co-hwGYY.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./filter-Djvxy2sR.js";import"./applications-WAjZkOx7.js";const I=V({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:p(o)})):x(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:p(o.value)})))}}});function N(e,r,o,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=V({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,r,o,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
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
`;q();const{expect:P}=__STORYBOOK_MODULE_TEST__,lo={title:"Shared/Components/Selects/AggregationSelector",component:_,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{}},a={render:()=>h(K),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},i={args:{modelValue:m.Sum},play:async({canvas:e})=>{await P(await e.findByText("Sum")).toBeVisible()}},so=["Default","Variations","Selected"];var l,s,u;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {}
}`,...(u=(s=t.parameters)==null?void 0:s.docs)==null?void 0:u.source}}};var g,c,d;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var f,S,A;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    modelValue: AggregationType.Sum
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Sum")).toBeVisible();
  }
}`,...(A=(S=i.parameters)==null?void 0:S.docs)==null?void 0:A.source}}};export{t as Default,i as Selected,a as Variations,so as __namedExportsOrder,lo as default};
