import{aa as b,c as B,af as v,ag as T,m as W,am as _,r as h,ai as q,b as O,A as k,a7 as x}from"./iframe-CqaQTXhi.js";import{_ as $}from"./FSAutocompleteField-CbVneVHT.js";import{f as s}from"./chartsTools-RLB1dc2K.js";import{g as D}from"./enumTools-BEsapygt.js";import{A as p}from"./charts-CcTvxvUc.js";import{c as I}from"./vueWarnings-jehrWq8U.js";import{F as N}from"./FSCol-Cwu5D1SH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-Wm6K5J4p.js";import"./FSTextField-CyLMPtJU.js";import"./FSBaseField-DvrmTAzk.js";import"./FSSpan-Cigt6HQ5.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./FSRow-KyG-G4t4.js";import"./css-CTi5GDz8.js";import"./useColors-CW83VpO0.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSText-D37cMHUP.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";import"./useRules-GoBI7Ym2.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./index-GbsXjlHU.js";import"./transition-cZksfqAw.js";import"./VLabel-B1MvBBM5.js";import"./VInput-CUxohOSp.js";import"./density-HjwagAH_.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cqbt-H4n.js";import"./FSDialogMenu-B_4ssB9X.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./dialog-transition-BSLxIYEQ.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./FSRadio-BO3CpRHs.js";import"./VSelect-Cms6cEl2.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VMenu-Rxocd_tY.js";import"./filter-_3Z7BdRK.js";import"./applications-WAjZkOx7.js";const U=b({name:"FSAggregationSelector",components:{FSAutocompleteField:$},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:B(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:s(r)})):D(p).filter(r=>r.value!==p.None).map(r=>({id:r.value,label:s(r.value)})))}}});function L(e,t,r,w,C,E){return _(),T($,W({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const F=v(U,[["render",L]]),K=b({name:"AggregationSelectorVariations",setup(){return{value:h(null)}}});function M(e,t,r,w,C,E){return _(),T(N,null,{default:q(()=>[O(F,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const P=v(K,[["render",M]]),R=`<template>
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
