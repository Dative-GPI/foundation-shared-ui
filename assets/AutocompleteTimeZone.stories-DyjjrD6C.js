import{ah as f,r as m,am as S,at as T,an as Z,ap as V,b as i,B as w}from"./iframe-CBSP965r.js";import{_ as l}from"./FSAutocompleteTimeZone-C0Z9vNyt.js";import{F as A}from"./FSCol-C6hAAl5_.js";import{_ as a}from"./FSDivider-PeXeu37P.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CoqQ-U1L.js";import"./FSSearchField-C2-W5Czl.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSRow-BKKDkAVt.js";import"./css-CZjRhrIJ.js";import"./useRules-DHEvbS3S.js";import"./useColors-B9Ga33B2.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./FSIcon-BX4CHYfq.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-hwPkcA2U.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSCheckbox-Bzy5CU0a.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./filter-DVvxZtTd.js";import"./FSChip-XRjlLoB2.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAutocomplete-DtvQAgcc.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=m(null),o=m(null),p=m([]),u=m([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(A,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
