import{aa as c,c as F,af as f,ag as S,m as C,am as A,r as T,ai as _,b as k,A as w}from"./iframe-De564Lvy.js";import{_ as V}from"./FSAutocompleteField-DSyxotdA.js";import{g as n,A as m}from"./chartsTools-CR_t00-B.js";import{g as h}from"./enumTools-BEsapygt.js";import{F as q}from"./FSCol-DWYCFRJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BuStPIrZ.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useColors-BWhAc6hj.js";import"./FSButton-g4jUB-bX.js";import"./FSRouterLink-DPG4bpex.js";import"./FSText-CNxgkCgG.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./FSCard-Czht5O4F.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";import"./attrs-MHE5gvkP.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./transition-CF66bC4x.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./anchor-CCs4m8hj.js";import"./rounded-CAyt5aWE.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CykbZMRH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-3iFR3_JY.js";import"./FSDialogMenu-CxiZ8j07.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./dialog-transition-CxNM7quQ.js";import"./FSSlideGroup-vr5ut--Z.js";import"./FSButtonNextIcon-BDtBU_0g.js";import"./VSlideGroup-C7jIwNI5.js";import"./group-ChN9oS04.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSToggleSet-u0ax1n2o.js";import"./FSWrapGroup-BIfx22VH.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./FSFadeOut-BYwklNOo.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./FSRadio-BOhByRU8.js";import"./VSelect-DSUyZTLI.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VMenu-DO-Omwql.js";import"./filter-CZLykSyj.js";import"./applications-WAjZkOx7.js";const E=c({name:"FSAggregationSelector",components:{FSAutocompleteField:V},props:{modelValue:{type:Number,required:!1},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:F(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:n(o)})):h(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:n(o.value)})))}}});function I(e,r,o,$,b,y){return A(),S(V,C({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const v=f(E,[["render",I]]),N=c({name:"AggregationSelectorVariations",setup(){return{value:T(null)}}});function B(e,r,o,$,b,y){return A(),S(q,null,{default:_(()=>[k(v,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const D=f(N,[["render",B]]),U=`<template>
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
`,oo={title:"Shared/Components/Selects/AggregationSelector",component:v,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{}},a={render:()=>w(D),parameters:{controls:{disable:!0},docs:{source:{code:U}}}},ro=["Default","Variations"];var p,l,s;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {}
}`,...(s=(l=t.parameters)==null?void 0:l.docs)==null?void 0:s.source}}};var g,u,d;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(d=(u=a.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};export{t as Default,a as Variations,ro as __namedExportsOrder,oo as default};
