import{ag as A,c as w,ah as y,ai as v,m as B,ao as b,r as k,ak as E,b as O,B as h,s as q}from"./iframe-CkC45jAy.js";import{_ as T}from"./FSAutocompleteField-yPx4jhPX.js";import{f as p}from"./chartsTools-CkbthgPY.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-DTldi-Hq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-C0ZPRHFr.js";import"./FSTextField-Bu1jQwms.js";import"./FSBaseField-CoM_WPvN.js";import"./FSSpan-DWR0FWec.js";import"./useBreakpoints-CkGckYhj.js";import"./useSlots-CKYINoUb.js";import"./FSRow-CfxGF3lD.js";import"./css-CzU187de.js";import"./useRules-BXgbV_Io.js";import"./useColors-BPnqWDtq.js";import"./VInput-CJPu8h-W.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./index-BP3LWmJf.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./FSButton-2cbrHP3b.js";import"./FSRouterLink-DdMVO48O.js";import"./FSText-DmbNpsZA.js";import"./FSIcon-B99MOAiC.js";import"./FSCard-DPrAgtxq.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./forwardRefs-C-GTDzx5.js";import"./index-eEZOnZF6.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-B8Rx70PO.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./dialog-transition-C-2l8wz5.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./filter-FKtfzr6C.js";import"./applications-WAjZkOx7.js";const I=A({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:p(o)})):x(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:p(o.value)})))}}});function N(e,r,o,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=A({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,r,o,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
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
`;q();const{expect:P}=__STORYBOOK_MODULE_TEST__,so={title:"Shared/Components/Selects/AggregationSelector",component:_,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{}},a={render:()=>h(K),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},i={args:{modelValue:m.Sum},play:async({canvas:e})=>{await P(await e.findByText("Sum")).toBeVisible()}},lo=["Default","Variations","Selected"];var s,l,u;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {}
}`,...(u=(l=t.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,c,d;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var f,S,V;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    modelValue: AggregationType.Sum
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Sum")).toBeVisible();
  }
}`,...(V=(S=i.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};export{t as Default,i as Selected,a as Variations,lo as __namedExportsOrder,so as default};
