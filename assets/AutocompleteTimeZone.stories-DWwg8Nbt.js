import{ag as f,r,ah as S,ao as T,ai as Z,ak as V,b as i,A}from"./iframe-CTGJ999y.js";import{_ as l}from"./FSAutocompleteTimeZone-CRxnVUih.js";import{F as w}from"./FSCol-CyzNIZtc.js";import{_ as a}from"./FSDivider-BTo-OxiR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-qMRBIEg8.js";import"./FSSearchField-CYopNG-l.js";import"./FSTextField-seKhnypE.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSpan-DjgYHPTN.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useColors-DMbWQhWE.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CsDV6v7V.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./dialog-transition-DKwObtlr.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./VSlideGroup-Co-hwGYY.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./filter-Djvxy2sR.js";import"./FSChip-CLzilrP2.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAutocomplete-DtrGSg-V.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(w,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
