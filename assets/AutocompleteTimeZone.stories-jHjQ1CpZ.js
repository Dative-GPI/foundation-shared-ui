import{ag as f,r,ah as S,ao as T,ai as Z,ak as V,b as i,A}from"./iframe-oAv8dEFM.js";import{_ as l}from"./FSAutocompleteTimeZone-VfImoSrw.js";import{F as w}from"./FSCol-Fo5HCwXK.js";import{_ as a}from"./FSDivider-CeT9rKyS.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-B1WecCfZ.js";import"./FSSearchField-DTVTWQN5.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./FSRow-CRUcO92-.js";import"./css-igWhbTIH.js";import"./useColors-eGSZYKOI.js";import"./FSButton-DaV9d4P0.js";import"./FSRouterLink-CI9owGAj.js";import"./FSText-t5kZgSLR.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./FSCard-T9mqilgC.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./attrs-MHE5gvkP.js";import"./useRules-E1O2eHb7.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./filter-Bg__fOxl.js";import"./FSChip-C4Y_C0Zl.js";import"./composableFactory-Db6-qJ2Z.js";import"./base-CmdGny12.js";import"./useAutocomplete-BCMXLyL7.js";const F=f({name:"AutocompleteTimeZoneVariations",setup(){const e=r(null),o=r(null),p=r([]),u=r([]);return{value1:e,value2:o,value3:p,value4:u}}});function $(e,o,p,u,C,z){return T(),Z(w,null,{default:V(()=>[i(l,{label:e.$tr("ui.examples.timezone","TimeZone"),modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=t=>e.value1=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-toggleset-disabled","TimeZone with toggleset disabled"),toggleSetDisabled:!0,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=t=>e.value2=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple","TimeZone with multiple"),multiple:!0,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=t=>e.value3=t)},null,8,["label","modelValue"]),i(a),i(l,{label:e.$tr("ui.examples.timezone-with-multiple-and-toggleset-disabled","TimeZone with multiple and toggleSet disabled"),multiple:!0,toggleSetDisabled:!0,modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=t=>e.value4=t)},null,8,["label","modelValue"])]),_:1})}const h=S(F,[["render",$]]),D=`<template>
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
