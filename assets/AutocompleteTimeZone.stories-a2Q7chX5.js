import{af as f,r,ak as S,ar as T,al as Z,an as V,b as i,B as w}from"./iframe-N_eZX91G.js";import{_ as l}from"./FSAutocompleteTimeZone-CxEAv5QK.js";import{F as A}from"./FSCol-Bs5xjseE.js";import{_ as a}from"./FSDivider-ByHA7SN3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-BgS-1B-q.js";import"./FSSearchField-CItOGVfy.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useRules-D7ZJnK71.js";import"./useColors-DCqw6_4O.js";import"./VInput-D5Ac0r-T.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./index-D7R-gjYM.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./FSButton-Bwbj26pX.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSText-BdWKA7sD.js";import"./FSIcon-CWXYB0Ys.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DbR0BLEy.js";import"./VDialog-D-eXikkp.js";import"./VOverlay-7lnC6GMd.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./dialog-transition-QRyaR1iR.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./VSlideGroup-DKKjo6Gh.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSToggleSet-gAQs2rm3.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSLoader-Bi3O1pRM.js";import"./elevation-Bc4__Yqa.js";import"./FSRadio-DnEPaRAg.js";import"./VSelect-C2oiGim3.js";import"./VList-sLt6pqW9.js";import"./border-UxPqMvk7.js";import"./variant-9VfTcORH.js";import"./VImg-CaTLa4no.js";import"./VMenu-DH1VE8XG.js";import"./filter-DBFYps9W.js";import"./FSChip-CqkSIZi1.js";import"./composableFactory-BWuivuWL.js";import"./base-CmdGny12.js";import"./useAutocomplete-BGPmcUMb.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(A,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const D=S(F,[["render",$]]),h=`<template>
  <FSCol>
    <FSAutocompleteTimeZone
      :label="$tr('ui.examples.timezone', 'TimeZone')"
      v-model="value1"
    />
    <FSDivider />
    <FSAutocompleteTimeZone
      :label="$tr('ui.examples.timezone-with-toggleset-disabled', 'TimeZone with toggleset disabled')"
      :toggleSetDisabled="true"
      v-model="value2"
    />
    <FSDivider />
    <FSAutocompleteTimeZone
      :label="$tr('ui.examples.timezone-with-multiple', 'TimeZone with multiple')"
      :multiple="true"
      v-model="value3"
    />
    <FSDivider />
    <FSAutocompleteTimeZone
      :label="$tr('ui.examples.timezone-with-multiple-and-toggleset-disabled', 'TimeZone with multiple and toggleSet disabled')"
      :multiple="true"
      :toggleSetDisabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AutocompleteTimeZoneVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>([]);
    const value4 = ref<string[]>([]);

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,Ye={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{label:"TimeZone"}},n={render:()=>w(D),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},_e=["Default","Variations"];var s,d,c;m.parameters={...m.parameters,docs:{...(s=m.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=m.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{m as Default,n as Variations,_e as __namedExportsOrder,Ye as default};
