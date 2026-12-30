import{ag as f,r as m,al as S,as as T,am as Z,ao as V,b as i,B as w}from"./iframe-CkBeCRg1.js";import{_ as l}from"./FSAutocompleteTimeZone-C5j4tLXp.js";import{F as A}from"./FSCol-DuxGvjN4.js";import{_ as a}from"./FSDivider-CdK55LpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-C1RegpxZ.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useRules-C3IZK6GJ.js";import"./useColors-DXDGzb1e.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./FSIcon-rdcTBtW6.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-3J56CBo6.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./filter-DjJHCnPl.js";import"./FSChip-DjKr_gSj.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAutocomplete-BfYa03CZ.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=m(null),o=m(null),p=m([]),u=m([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(A,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const D=S(F,[["render",$]]),h=`<template>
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
`,_e={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{label:"TimeZone"}},n={render:()=>w(D),parameters:{controls:{disable:!0},docs:{source:{code:h}}}},eo=["Default","Variations"];var s,d,c;r.parameters={...r.parameters,docs:{...(s=r.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "TimeZone"
  }
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,v,b;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => h(AutocompleteTimeZoneVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: AutocompleteTimeZoneVariationsSource } } }
}`,...(b=(v=n.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};export{r as Default,n as Variations,eo as __namedExportsOrder,_e as default};
