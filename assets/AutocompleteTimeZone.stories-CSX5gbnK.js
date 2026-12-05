import{ag as f,r,ah as S,ao as T,ai as Z,ak as V,b as i,A}from"./iframe-ChWg1bO0.js";import{_ as l}from"./FSAutocompleteTimeZone-CN6eskO8.js";import{F as w}from"./FSCol-COe1NFk4.js";import{_ as a}from"./FSDivider-Bmvk-BB1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-BTb3iX0_.js";import"./FSSearchField-DC-5lJLz.js";import"./FSTextField-BGq8d6Ay.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSpan-77fyAZvC.js";import"./useBreakpoints-CwUsbGmo.js";import"./useSlots-DBH3ABeW.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useColors-is7B3m9j.js";import"./FSButton-BMjJkItZ.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSText-jFLrOBk9.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./FSCard-B5u5-E6q.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./attrs-MHE5gvkP.js";import"./useRules-BMprzCjs.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./density-OKRASUA3.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./anchor-CQZdfAWC.js";import"./rounded-BtWJHexY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-u85pzc75.js";import"./VDialog-BIon7CHk.js";import"./VOverlay-BWkKAeCC.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./dialog-transition-BGdvd8qK.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./VSlideGroup-DsiII2Cc.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSToggleSet-CG2c8TXw.js";import"./FSWrapGroup-B_k_hfdr.js";import"./FSCheckbox-CIwd1V_q.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./index-DhraZP1z.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./FSRadio-cYyte10Q.js";import"./VSelect-BCcQpbsa.js";import"./VList-D9kmvnW6.js";import"./border-aqeOBM0u.js";import"./variant-CLeNVKZN.js";import"./VImg-C0XMNFpw.js";import"./VMenu-Bxg0CHHZ.js";import"./filter-B5kx70Yo.js";import"./FSChip-DrfLA5R1.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAutocomplete-DAa9LsU7.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(w,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
`,Ye={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{label:"TimeZone"}},n={render:()=>A(h),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},_e=["Default","Variations"];var s,d,c;m.parameters={...m.parameters,docs:{...(s=m.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=m.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{m as Default,n as Variations,_e as __namedExportsOrder,Ye as default};
