import{aa as R,r as o,af as $,am as C,ag as q,ai as u,b as a,an as E,ao as U,A as h}from"./iframe-D-Lm1ZSB.js";import{F as n}from"./FSTagField-D5-kYgY-.js";import{C as k}from"./useColors-7DlMpR-s.js";import{F as w}from"./FSCol-Dhfbj6jn.js";import{_ as t}from"./FSDivider-DH1eAgzW.js";import{d as y}from"./rules-CZA8-NFA.js";import{_ as W}from"./FSForm-DiA52jG4.js";import{_ as B}from"./FSRow-BbuXmPKh.js";import{_ as N}from"./FSText-KUhZRMY_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-CQnVw9ug.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSButton-BP_GE6yv.js";import"./FSRouterLink-fvZvQwqw.js";import"./FSIcon-3DroAcs3.js";import"./css-WAlZBjis.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./FSCard-BGN562bP.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";import"./attrs-MHE5gvkP.js";import"./useRules-DstKq576.js";import"./VTextField-vsPNGcEK.js";import"./VField-DoQ4cbbo.js";import"./index-DTDTfZix.js";import"./transition-oDenVfbm.js";import"./VLabel-VnTgF_Sj.js";import"./VInput-C-cFOsq3.js";import"./density-CLLpncyX.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./anchor-RG79y_xj.js";import"./rounded-CtzIO5kl.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DmbtDRSw.js";import"./FSTagGroup-BHFVyeHa.js";import"./FSSlideGroup-B3k4r1Oq.js";import"./FSButtonNextIcon-DsdVWPg_.js";import"./VSlideGroup-DX8KDi6W.js";import"./group-D50vDqz0.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSWrapGroup-CxBGpwUu.js";import"./FSTag-BMZ4-LAF.js";import"./VBtn-Dz3g9vOj.js";import"./border-_jP9IVAV.js";import"./elevation-fU45MskV.js";import"./variant-Ce_A6UMl.js";import"./position-y70WVV6i.js";import"./router-B8aW_YU5.js";import"./index-5TXHSCBV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CfALTlqk.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYbT-Fsp.js";import"./startOfDay-C4pDH4rb.js";const A=R({name:"TagFieldVariations",setup(){const e=o(["full","tag","variant"]),r=o(["standard","tag","variant"]),i=o([]),s=o(["thou","shalt","not","edit"]);return{ColorEnum:k,value1:e,value2:r,value3:i,value4:s}}});function I(e,r,i,s,D,x){return C(),q(w,null,{default:u(()=>[a(n,{label:e.$tr("ui.examples.tag-full-light-color","Tag, full, light color"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.tag-standard-light-color","Tag, standard, light color"),tagVariant:"standard",maxWidth:"200px",modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.required-tag-full-warning-color-with","Required tag, full, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),tagColor:e.ColorEnum.Warning,required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","tagColor","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.disabled-tag-full-error-color-width","Disabled tag, full, error color, width description"),description:e.$tr("ui.examples.description","description"),tagColor:e.ColorEnum.Error,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=l=>e.value4=l)},null,8,["label","description","tagColor","modelValue"])]),_:1})}const O=$(A,[["render",I]]),j=`<template>
  <FSCol>
    <FSTagField
      :label="$tr('ui.examples.tag-full-light-color', 'Tag, full, light color')"
      v-model="value1"
    />
    <FSDivider />
    <FSTagField
      :label="$tr('ui.examples.tag-standard-light-color', 'Tag, standard, light color')"
      tagVariant="standard"
      maxWidth="200px"
      v-model="value2"
    />
    <FSDivider />
    <FSTagField
      :label="$tr('ui.examples.required-tag-full-warning-color-with', 'Required tag, full, warning color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :tagColor="ColorEnum.Warning"
      :required="true"
      v-model="value3"
    />
    <FSDivider />
    <FSTagField
      :label="$tr('ui.examples.disabled-tag-full-error-color-width', 'Disabled tag, full, error color, width description')"
      :description="$tr('ui.examples.description', 'description')"
      :tagColor="ColorEnum.Error"
      :disabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TagFieldVariations",
  setup() {
    const value1 = ref(["full", "tag", "variant"]);
    const value2 = ref(["standard", "tag", "variant"]);
    const value3 = ref<string[]>([]);
    const value4 = ref(["thou", "shalt", "not", "edit"]);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,z=R({name:"TagFieldRules",setup(){const e=o(!1),r=o([]),i=o(["a","b","c"]),s=o([]);return{TagRules:y,valid:e,value1:r,value2:i,value3:s}}});function G(e,r,i,s,D,x){return C(),q(W,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=l=>e.valid=l),variant:"standard"},{default:u(()=>[a(w,null,{default:u(()=>[a(B,null,{default:u(()=>[a(N,null,{default:u(()=>[E(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),a(t),a(n,{label:e.$tr("ui.examples.rules-required-min-2-tags","Rules: required & min 2 tags"),rules:[e.TagRules.required(),e.TagRules.min(2)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.rules-max-5-tags","Rules: max 5 tags"),rules:[e.TagRules.max(5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.rules-required-max-10-tags-min","Rules: required & max 10 tags & min 5 tags"),rules:[e.TagRules.required(),e.TagRules.min(5),e.TagRules.max(10)],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(z,[["render",G]]),J=`<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSTagField
        :label="$tr('ui.examples.rules-required-min-2-tags', 'Rules: required & min 2 tags')"
        :rules="[TagRules.required(), TagRules.min(2)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTagField
        :label="$tr('ui.examples.rules-max-5-tags', 'Rules: max 5 tags')"
        :rules="[TagRules.max(5)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSTagField
        :label="$tr('ui.examples.rules-required-max-10-tags-min', 'Rules: required & max 10 tags & min 5 tags')"
        :rules="[TagRules.required(), TagRules.min(5), TagRules.max(10)]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TagRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TagFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<string[]>([]);
    const value2 = ref(["a", "b", "c"]);
    const value3 = ref<string[]>([]);

    return {
      TagRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,er={title:"Shared/Components/Input fields/TagField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Tags"}},m={render:()=>h(O),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},p={render:()=>h(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},rr=["Default","Variations","Rules"];var g,v,f;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(f=(v=d.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var c,F,T;m.parameters={...m.parameters,docs:{...(c=m.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(TagFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldVariationsSource } } }
}`,...(T=(F=m.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var S,b,V;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TagFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldRulesSource } } }
}`,...(V=(b=p.parameters)==null?void 0:b.docs)==null?void 0:V.source}}};export{d as Default,p as Rules,m as Variations,rr as __namedExportsOrder,er as default};
