import{aa as b,c as B,af as v,ag as T,m as W,am as _,r as h,ai as q,b as O,A as k,a7 as x}from"./iframe-DRYd8-rE.js";import{_ as $}from"./FSAutocompleteField-KJ6G4C43.js";import{f as s}from"./chartsTools-CaGMRkKR.js";import{g as D}from"./enumTools-BEsapygt.js";import{A as p}from"./charts-CcTvxvUc.js";import{c as I}from"./vueWarnings-CBeJiJEe.js";import{F as N}from"./FSCol-DyMOPWAa.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DK3xaeV0.js";import"./FSTextField-X-ox9_qP.js";import"./FSBaseField-4PjvRxbN.js";import"./FSSpan-Dih4vwh9.js";import"./useBreakpoints-BMjyCyED.js";import"./useSlots-C-JOfHb7.js";import"./FSRow-C30c82we.js";import"./css-DLqjJy08.js";import"./useColors-DLwV41R9.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./attrs-MHE5gvkP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./anchor-DcLjiaPz.js";import"./rounded-D4gONot-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DVw7Hg4U.js";import"./FSDialogMenu-MEi41mfd.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./dialog-transition-C8yDg7OQ.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./VSlideGroup-udGy0Er5.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./filter-Do-AjGua.js";import"./applications-WAjZkOx7.js";const U=b({name:"FSAggregationSelector",components:{FSAutocompleteField:$},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:B(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:s(r)})):D(p).filter(r=>r.value!==p.None).map(r=>({id:r.value,label:s(r.value)})))}}});function L(e,t,r,w,C,E){return _(),T($,W({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const F=v(U,[["render",L]]),K=b({name:"AggregationSelectorVariations",setup(){return{value:h(null)}}});function M(e,t,r,w,C,E){return _(),T(N,null,{default:q(()=>[O(F,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const P=v(K,[["render",M]]),R=`<template>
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
