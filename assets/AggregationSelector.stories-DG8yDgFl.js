import{ac as A,c as w,ah as y,ai as v,m as B,ao as b,r as k,ak as E,b as O,B as h,s as q}from"./iframe-CZvzSczF.js";import{_ as T}from"./FSAutocompleteField-BA8w8VGL.js";import{f as p}from"./chartsTools-DQNiRC_X.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-CLCV9I-L.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DRvyaJde.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSpan-DFQUkiZb.js";import"./useBreakpoints-BcnbFaOV.js";import"./useSlots-BZcqdxTB.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useRules-BpTpQiaU.js";import"./useColors-DzcpmsPr.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./FSButton-gCJcwfeu.js";import"./FSRouterLink-BnqjnATq.js";import"./FSText-B-7ceX49.js";import"./FSIcon-ohhqx6-S.js";import"./FSCard-DnwUEORs.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CViPUcNY.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./dialog-transition-CWOoxflm.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./VSlideGroup-BYECd1WJ.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./FSFadeOut-C99ml-C2.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./filter-DTIW8oWr.js";import"./applications-WAjZkOx7.js";const I=A({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:p(o)})):x(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:p(o.value)})))}}});function N(e,r,o,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=A({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,r,o,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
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
