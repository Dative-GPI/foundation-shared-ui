import{af as A,c as w,ak as y,al as v,m as B,ar as b,r as k,an as E,b as O,B as h,s as q}from"./iframe-DroBzPkr.js";import{_ as T}from"./FSAutocompleteField-Bzim3_Qy.js";import{f as p}from"./chartsTools-DRv7rFyH.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-Dz7iMIFH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-B4l8pwvt.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BOVVIsX2.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./filter-CdvWW0FL.js";import"./applications-WAjZkOx7.js";const I=A({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:p(r)})):x(m).filter(r=>r.value!==m.None).map(r=>({id:r.value,label:p(r.value)})))}}});function N(e,t,r,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=A({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,t,r,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
  <FSCol>
    <FSAggregationSelector
      v-model="value"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { AggregationType } from "@dative-gpi/foundation-shared-domain/enums";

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
`;q();const{expect:P}=__STORYBOOK_MODULE_TEST__,lr={title:"Shared/Components/Selects/AggregationSelector",component:_,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{}},a={render:()=>h(K),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},i={args:{modelValue:m.Sum},play:async({canvas:e})=>{await P(await e.findByText("Sum")).toBeVisible()}},sr=["Default","Variations","Selected"];var l,s,u;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {}
}`,...(u=(s=o.parameters)==null?void 0:s.docs)==null?void 0:u.source}}};var g,c,d;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AggregationSelectorVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AggregationSelectorVariationsSource } } }
}`,...(d=(c=a.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var f,S,V;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    modelValue: AggregationType.Sum
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Sum")).toBeVisible();
  }
}`,...(V=(S=i.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};export{o as Default,i as Selected,a as Variations,sr as __namedExportsOrder,lr as default};
