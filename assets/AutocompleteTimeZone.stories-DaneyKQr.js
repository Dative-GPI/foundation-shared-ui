import{aa as f,r as m,af as S,am as T,ag as Z,ai as V,b as i,A}from"./iframe-ppFgzJ8E.js";import{_ as l}from"./FSAutocompleteTimeZone-DUErrbfb.js";import{F as w}from"./FSCol-DCWHRCug.js";import{_ as a}from"./FSDivider-SRm3QyQ-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-D2IsFgCz.js";import"./FSSearchField-CI4wCwYZ.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./FSSpan-625qdm_i.js";import"./useBreakpoints-B_r3QWd7.js";import"./useSlots-BTEAcmOX.js";import"./FSRow-Bpg41V8x.js";import"./css-ByeDdacI.js";import"./useColors-D7kjvMUA.js";import"./FSButton-1w0FEPc7.js";import"./FSRouterLink-BtdQPii8.js";import"./FSText-DkBOd410.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./FSCard-Dl9topPq.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";import"./attrs-MHE5gvkP.js";import"./useRules-DEqXviGL.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./index-Dn5VVAVP.js";import"./transition-D2-Y7a0H.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./density-CUsFU21N.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CXuLbqar.js";import"./forwardRefs-C-GTDzx5.js";import"./index-tCUyo4De.js";import"./FSDialogMenu-66Ykp1c-.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./dialog-transition-DWWGX-4Y.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./VSlideGroup-EuKzLccE.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSCheckbox-CCBI43xJ.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./index-B5RYUIZG.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSLoader-iWozeFrY.js";import"./elevation-CCrZPlNS.js";import"./FSRadio-zYNY0KHy.js";import"./VSelect-BXeU9TWR.js";import"./VList-Cu69hH46.js";import"./border-BckHgNlX.js";import"./variant-Do_C3kP5.js";import"./VImg-BEsNtKHl.js";import"./VMenu-DQXN8VRn.js";import"./filter-BQ05XyMo.js";import"./FSChip-CunLXUcN.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAutocomplete-63tCtSXf.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=m(null),o=m(null),p=m([]),u=m([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(w,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const D=S(F,[["render",$]]),h=`<template>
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
`,Xe={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{label:"TimeZone"}},n={render:()=>A(D),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},Ye=["Default","Variations"];var s,d,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{r as Default,n as Variations,Ye as __namedExportsOrder,Xe as default};
