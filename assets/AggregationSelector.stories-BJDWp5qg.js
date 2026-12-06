import{ag as A,c as w,ah as y,ai as v,m as B,ao as b,r as k,ak as E,b as O,B as h,s as q}from"./iframe-DoguCnDT.js";import{_ as T}from"./FSAutocompleteField-CVowmfbO.js";import{f as p}from"./chartsTools-pfZW1lUl.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-DuOouvE0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-B4XKb2q0.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useRules-Cke-WDiv.js";import"./useColors-Nn-Ebeul.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSText-D9OKyW96.js";import"./FSIcon-nyFs8vn8.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-HG6FeJXi.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./filter-W0e9506g.js";import"./applications-WAjZkOx7.js";const I=A({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:p(o)})):x(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:p(o.value)})))}}});function N(e,r,o,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=A({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,r,o,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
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
