import{aa as c,c as F,af as f,ag as S,m as C,am as A,r as T,ai as _,b as k,A as w}from"./iframe-D-Lm1ZSB.js";import{_ as V}from"./FSAutocompleteField-DWgGU1cf.js";import{f as n}from"./chartsTools-wUk8VZJN.js";import{g as h}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as q}from"./FSCol-Dhfbj6jn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-f0DrDrBd.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useColors-7DlMpR-s.js";import"./FSButton-BP_GE6yv.js";import"./FSRouterLink-fvZvQwqw.js";import"./FSText-KUhZRMY_.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./FSCard-BGN562bP.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";import"./attrs-MHE5gvkP.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DTDTfZix.js";import"./transition-oDenVfbm.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./density-CLLpncyX.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DmbtDRSw.js";import"./FSDialogMenu-DdjDGhd8.js";import"./VDialog-CEjfRRMV.js";import"./VOverlay-BrYByvNc.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./dialog-transition--9x4uNxZ.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./VSlideGroup-DX8KDi6W.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSToggleSet-Bn7tDTTW.js";import"./FSWrapGroup-CxBGpwUu.js";import"./FSCheckbox--XRAklh5.js";import"./VCheckboxBtn-BxHnrIhq.js";import"./VSelectionControl-DU6nfXYt.js";import"./index-5TXHSCBV.js";import"./FSFadeOut-C3KIs8RU.js";import"./FSLoader-CEftw9S3.js";import"./elevation-fU45MskV.js";import"./FSRadio-BPtFY5Uf.js";import"./VSelect-Bm3KSsNd.js";import"./VList-B-h5USn-.js";import"./border-_jP9IVAV.js";import"./variant-Ce_A6UMl.js";import"./VImg-iUNtCste.js";import"./VMenu-BIT6Xmha.js";import"./filter-7snlkHr5.js";import"./applications-WAjZkOx7.js";const E=c({name:"FSAggregationSelector",components:{FSAutocompleteField:V},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:F(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:n(o)})):h(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:n(o.value)})))}}});function I(e,r,o,$,b,y){return A(),S(V,C({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const v=f(E,[["render",I]]),N=c({name:"AggregationSelectorVariations",setup(){return{value:T(null)}}});function B(e,r,o,$,b,y){return A(),S(q,null,{default:_(()=>[k(v,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const D=f(N,[["render",B]]),U=`<template>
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
`,ro={title:"Shared/Components/Selects/AggregationSelector",component:v,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{}},a={render:()=>w(D),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},to=["Default","Variations"];var p,l,s;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {}
}`,...(s=(l=t.parameters)==null?void 0:l.docs)==null?void 0:s.source}}};var g,u,d;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(d=(u=a.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};export{t as Default,a as Variations,to as __namedExportsOrder,ro as default};
