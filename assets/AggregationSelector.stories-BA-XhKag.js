import{aa as b,c as B,af as v,ag as T,m as W,am as _,r as h,ai as q,b as O,A as k,a7 as x}from"./iframe-m08o5kpZ.js";import{_ as $}from"./FSAutocompleteField-RGjqgn4P.js";import{f as s}from"./chartsTools-L-IwnsDu.js";import{g as D}from"./enumTools-BEsapygt.js";import{A as p}from"./charts-CcTvxvUc.js";import{c as I}from"./vueWarnings-BsNE3xAM.js";import{F as N}from"./FSCol-DAjYLgeg.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-W9lwc_FS.js";import"./FSTextField-D2Ee3iEd.js";import"./FSBaseField-DRIwrBIo.js";import"./FSSpan-DvAfbAg3.js";import"./useBreakpoints-DJoKUrd3.js";import"./useSlots-BVLtknpd.js";import"./FSRow-B-YPupWd.js";import"./css-BGmNJHgH.js";import"./useColors-VFE5FEy3.js";import"./FSButton-h8Qpb26F.js";import"./FSRouterLink-B5YKTMa9.js";import"./FSText-CgOKhj6k.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./FSCard-DX_IczFk.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";import"./attrs-MHE5gvkP.js";import"./useRules-BY99r-tG.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./index-CUJJFIT2.js";import"./transition-CFNV2pCy.js";import"./VLabel-CZmQ-LkE.js";import"./VInput-CW1Ju9Ae.js";import"./density-ZsICmP2G.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gl0j5S3a.js";import"./FSDialogMenu-B9HeTslu.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./dialog-transition-De5zUlqo.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./VSlideGroup-BexqpcJi.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./FSFadeOut-BH871G6E.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";import"./filter-B3U5fa-p.js";import"./applications-WAjZkOx7.js";const U=b({name:"FSAggregationSelector",components:{FSAutocompleteField:$},props:{modelValue:{type:Number,required:!1,default:null},label:{type:String,required:!1},allowedAggregation:{type:Array,required:!1,default:null}},emits:["update:modelValue"],setup(e){return{aggregationTypeItems:B(()=>e.allowedAggregation!=null?e.allowedAggregation.map(r=>({id:r,label:s(r)})):D(p).filter(r=>r.value!==p.None).map(r=>({id:r.value,label:s(r.value)})))}}});function L(e,t,r,w,C,E){return _(),T($,W({label:e.label??e.$tr("autocomplete.aggregation.label","Aggregation"),items:e.aggregationTypeItems,modelValue:e.modelValue,"onUpdate:modelValue":t[0]||(t[0]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["label","items","modelValue"])}const F=v(U,[["render",L]]),K=b({name:"AggregationSelectorVariations",setup(){return{value:h(null)}}});function M(e,t,r,w,C,E){return _(),T(N,null,{default:q(()=>[O(F,{modelValue:e.value,"onUpdate:modelValue":t[0]||(t[0]=i=>e.value=i)},null,8,["modelValue"])]),_:1})}const P=v(K,[["render",M]]),R=`<template>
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
