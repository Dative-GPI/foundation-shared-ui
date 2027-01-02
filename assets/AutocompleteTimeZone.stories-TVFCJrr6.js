import{ah as f,r as m,am as S,at as T,an as Z,ap as V,b as i,B as w}from"./iframe-DMYeYGUI.js";import{_ as l}from"./FSAutocompleteTimeZone-zrdumKdS.js";import{F as A}from"./FSCol-BAoOJJGY.js";import{_ as a}from"./FSDivider-BhDXGxi3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-rygul7K9.js";import"./FSSearchField-l5YQYjLe.js";import"./FSTextField-BtIgteeK.js";import"./FSBaseField-B_yJFUU3.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useRules-C1gKk26w.js";import"./useColors-DPZe6YlA.js";import"./VInput-DZksS4DW.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./index-CpWU_abl.js";import"./transition-DgG61vSp.js";import"./density-bXHmPrqM.js";import"./FSButton-ByS4w4re.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSText-DtkbyUf5.js";import"./FSIcon-BOJAtHr8.js";import"./FSCard-BT4pBvj7.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CDFGwWVn.js";import"./VField-JoPUEgRG.js";import"./VLabel-A79vZljK.js";import"./loader-S--ZLSFc.js";import"./VProgressLinear-DNccTdjZ.js";import"./anchor-BY-X7c2p.js";import"./rounded-BH-_3Qwa.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./forwardRefs-C-GTDzx5.js";import"./index-ChzSqQ1s.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CEwevAbt.js";import"./VDialog-DGvQS_6q.js";import"./VOverlay-BU23YekE.js";import"./lazy-BMi9WkTF.js";import"./router-DbTamx6a.js";import"./scopeId-DKvIwVra.js";import"./dialog-transition-BwFOtVkb.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./VSlideGroup-trmmPi5N.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSToggleSet-C0Aunw5S.js";import"./FSWrapGroup-DaM_tMpK.js";import"./FSCheckbox-YALrUOol.js";import"./VCheckboxBtn-yqYqXgdS.js";import"./VSelectionControl-JffH0eCp.js";import"./index-BSYlTBKE.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSLoader-CQtu96Rq.js";import"./elevation-yPmQR0yC.js";import"./FSRadio--Zbjwd4D.js";import"./VSelect-D1_2wJq0.js";import"./VList-FIqIgGLx.js";import"./border-BD0_9vYZ.js";import"./variant-B6DrS7vZ.js";import"./VImg-DJXOUpAT.js";import"./VMenu-DfmMXha7.js";import"./filter-DTMpn49F.js";import"./FSChip-ppL4h7T0.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAutocomplete-CEV5DwBh.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=m(null),o=m(null),p=m([]),u=m([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(A,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
`,_e={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{label:"TimeZone"}},n={render:()=>w(h),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},eo=["Default","Variations"];var s,d,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{r as Default,n as Variations,eo as __namedExportsOrder,_e as default};
