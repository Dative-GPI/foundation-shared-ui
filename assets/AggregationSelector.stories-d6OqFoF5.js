import{ag as A,c as w,ah as y,ai as v,m as B,ao as b,r as k,ak as E,b as O,B as h,s as q}from"./iframe-CpDIKE2Z.js";import{_ as T}from"./FSAutocompleteField-CLJnN_Ec.js";import{f as p}from"./chartsTools-ByVEN8uQ.js";import{g as x}from"./enumTools-BEsapygt.js";import{A as m}from"./charts-CcTvxvUc.js";import{F as D}from"./FSCol-DM-J39u1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BPic2_yk.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useRules-Br0PdBxG.js";import"./useColors-XCLOboem.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./index-DKawZ-AP.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSText-BYQC3Ic2.js";import"./FSIcon-Cv5b5_mw.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./dialog-transition-asC3KTIY.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./VSlideGroup-B0ZZC1ea.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./filter-DOEP_z0U.js";import"./applications-WAjZkOx7.js";const I=A({name:"FSAggregationSelector",components:{FSAutocompleteField:T},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:w(()=>e.allowedAggregation!=null?e.allowedAggregation.map(o=>({id:o,label:p(o)})):x(m).filter(o=>o.value!==m.None).map(o=>({id:o.value,label:p(o.value)})))}}});function N(e,r,o,$,F,C){return b(),v(T,B({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":r[0]||(r[0]=n=>e.$emit("update:modelValue",n))},e.$attrs),null,16,["label","items","modelValue"])}const _=y(I,[["render",N]]),U=A({name:"AggregationSelectorVariations",setup(){return{value:k(null)}}});function L(e,r,o,$,F,C){return b(),v(D,null,{default:E(()=>[O(_,{modelValue:e.value,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value=n)},null,8,["modelValue"])]),_:1})}const K=y(U,[["render",L]]),M=`<template>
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
