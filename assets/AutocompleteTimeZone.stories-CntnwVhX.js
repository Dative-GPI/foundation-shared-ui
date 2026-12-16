import{af as f,r,ak as S,ar as T,al as Z,an as V,b as i,B as w}from"./iframe-DroBzPkr.js";import{_ as l}from"./FSAutocompleteTimeZone-RPJJV2_C.js";import{F as A}from"./FSCol-Dz7iMIFH.js";import{_ as a}from"./FSDivider-CdC3nMxj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-Bzim3_Qy.js";import"./FSSearchField-B4l8pwvt.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./FSSpan-Cw5dnHah.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./FSIcon-BgZN47n8.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BOVVIsX2.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./filter-CdvWW0FL.js";import"./FSChip-D1GyrS-B.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAutocomplete-P-DMPfYr.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(A,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const D=S(F,[["render",$]]),h=`<template>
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
