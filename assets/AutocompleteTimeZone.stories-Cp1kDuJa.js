import{ac as f,r,ah as S,ao as T,ai as Z,ak as V,b as i,A}from"./iframe-ExwPJFd7.js";import{_ as l}from"./FSAutocompleteTimeZone-B_O74bV7.js";import{F as w}from"./FSCol-OvhJ4lbn.js";import{_ as a}from"./FSDivider-DjtfVboC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-C1XS07ld.js";import"./FSSearchField-CC6iJC7p.js";import"./FSTextField-YHYXlvvx.js";import"./FSBaseField-CVvc-bdr.js";import"./FSSpan-DbrC5Ip0.js";import"./useBreakpoints-Doc62VyH.js";import"./useSlots-fL82tTrx.js";import"./FSRow-BDUIMMGj.js";import"./css-B2WhetwD.js";import"./useColors-Chewymdx.js";import"./FSButton-CrfX37jn.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSText-XDVhCmI3.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./FSCard-Bl0ku44n.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./index-2AM6l_Cl.js";import"./transition-1lzuOnyA.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./FSDialogMenu-CnwfhcFI.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./dialog-transition-DrmTGRWT.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./VSlideGroup-BY65HxHy.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./filter-GkEHI6CL.js";import"./FSChip-CV9gpu6U.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAutocomplete-8rVv53mX.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(w,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
`,Xe={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{label:"TimeZone"}},n={render:()=>A(h),parameters:{controls:{disable:!0},docs:{source:{code:D}}}},Ye=["Default","Variations"];var s,d,c;m.parameters={...m.parameters,docs:{...(s=m.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=m.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{m as Default,n as Variations,Ye as __namedExportsOrder,Xe as default};
