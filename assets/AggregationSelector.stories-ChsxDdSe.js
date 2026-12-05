import{aa as b,c as B,af as v,ag as T,m as W,am as _,r as h,ai as q,b as O,A as k,a7 as x}from"./iframe-BZxavCRf.js";import{_ as $}from"./FSAutocompleteField-CcQS-mXz.js";import{f as s}from"./chartsTools-P9T-0hnD.js";import{g as D}from"./enumTools-BEsapygt.js";import{A as p}from"./charts-CcTvxvUc.js";import{c as I}from"./vueWarnings-BBIv7q9l.js";import{F as N}from"./FSCol-CUsSAbns.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-7Uyby4vH.js";import"./FSTextField-B51kAfcL.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useSlots-DsjYBm-Z.js";import"./FSRow-CY84yEQi.js";import"./css-E5CjE1ac.js";import"./useColors-BLLxtA7t.js";import"./FSButton-DNCgQfvQ.js";import"./FSRouterLink-CI7iuyml.js";import"./FSText-BAeVnxsh.js";import"./FSIcon-BcAJg67h.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./FSCard--bR-FrhF.js";import"./VProgressCircular-DTs9W1xD.js";import"./intersectionObserver-CbNC3_ba.js";import"./attrs-MHE5gvkP.js";import"./useRules-CFsXxy-b.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-CiE2Z3PH.js";import"./transition-xNGgt7aB.js";import"./VLabel-QUihaUxW.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BBa1aQ21.js";import"./FSDialogMenu-C2XmKTzX.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./dialog-transition-DwrF_5fr.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./filter-DlO_tevz.js";import"./applications-WAjZkOx7.js";const U=b({name:"FSAggregationSelector",components:{FSAutocompleteField:$},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:B(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:s(r)})):D(p).filter(r=>r.value!==p.None).map(r=>({id:r.value,label:s(r.value)})))}}});function L(e,t,r,w,C,E){return _(),T($,W({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const F=v(U,[["render",L]]),K=b({name:"AggregationSelectorVariations",setup(){return{value:h(null)}}});function M(e,t,r,w,C,E){return _(),T(N,null,{default:q(()=>[O(F,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const P=v(K,[["render",M]]),R=`<template>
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
`;x();const{expect:l}=__STORYBOOK_MODULE_TEST__,ur={title:"Shared/Components/Selects/AggregationSelector",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{}},a={render:()=>k(P),parameters:{controls:{disable:!0},docs:{source:{code:R}}}};let m;const n={args:{modelValue:p.Sum},beforeEach:()=>(m=I(),m.restore),play:async({canvas:e})=>{await l(await e.findByText("Sum")).toBeVisible(),await l(m.messages()).toEqual([])}},gr=["Default","Variations","Selected"];var u,g,c;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
