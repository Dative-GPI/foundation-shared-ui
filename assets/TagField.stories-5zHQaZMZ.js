import{ah as R,r as o,am as $,at as C,an as q,ap as u,b as a,au as E,av as U,B as h}from"./iframe-Bg2LHfbk.js";import{F as n}from"./FSTagField-DqhPx3li.js";import{C as k}from"./useColors-D9zcCcLj.js";import{F as w}from"./FSCol-B-fQlsqm.js";import{_ as t}from"./FSDivider-CepBM9S_.js";import{d as y}from"./rules-C9TjJmeU.js";import{_ as W}from"./FSForm-CBB3SCc_.js";import{_ as B}from"./FSRow-BXcZH9Yg.js";import{_ as N}from"./FSText-BrIEZV9y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-BzW_7zut.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./useRules-CuMqfMco.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./FSButton-IOjgFtgv.js";import"./FSRouterLink-K3jD-Apa.js";import"./FSIcon-DgVXcX6T.js";import"./css-FmQSOGkq.js";import"./FSCard-BnBuM8J3.js";import"./VProgressCircular-CX-ksFPS.js";import"./intersectionObserver-CfzksODW.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CeMmhNdC.js";import"./FSTagGroup-BEHZGXMb.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSTag-CHL-FMMb.js";import"./VBtn-BJCouO8G.js";import"./border-CHyTgpqB.js";import"./elevation-xB319f6L.js";import"./variant-D_dPUd-D.js";import"./position-Dk_ryqf2.js";import"./router-D1oVUHuh.js";import"./index-CDQf8tef.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CX5f5Sgd.js";import"./times-CqUFey1a.js";import"./useDateFormat-DDJQ0alO.js";import"./startOfDay-C4pDH4rb.js";const I=R({name:"TagFieldVariations",setup(){const e=o(["full","tag","variant"]),r=o(["standard","tag","variant"]),i=o([]),s=o(["thou","shalt","not","edit"]);return{ColorEnum:k,value1:e,value2:r,value3:i,value4:s}}});function O(e,r,i,s,D,x){return C(),q(w,null,{default:u(()=>[a(n,{label:e.$tr("ui.examples.tag-full-light-color","Tag, full, light color"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.tag-standard-light-color","Tag, standard, light color"),tagVariant:"standard",maxWidth:"200px",modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.required-tag-full-warning-color-with","Required tag, full, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),tagColor:e.ColorEnum.Warning,required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","description","tagColor","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.disabled-tag-full-error-color-width","Disabled tag, full, error color, width description"),description:e.$tr("ui.examples.description","description"),tagColor:e.ColorEnum.Error,disabled:!0,modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=l=>e.value4=l)},null,8,["label","description","tagColor","modelValue"])]),_:1})}const j=$(I,[["render",O]]),z=`<template>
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
`,A=R({name:"TagFieldRules",setup(){const e=o(!1),r=o([]),i=o(["a","b","c"]),s=o([]);return{TagRules:y,valid:e,value1:r,value2:i,value3:s}}});function G(e,r,i,s,D,x){return C(),q(W,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=l=>e.valid=l),variant:"standard"},{default:u(()=>[a(w,null,{default:u(()=>[a(B,null,{default:u(()=>[a(N,null,{default:u(()=>[E(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),a(t),a(n,{label:e.$tr("ui.examples.rules-required-min-2-tags","Rules: required & min 2 tags"),rules:[e.TagRules.required(),e.TagRules.min(2)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.rules-max-5-tags","Rules: max 5 tags"),rules:[e.TagRules.max(5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),a(t),a(n,{label:e.$tr("ui.examples.rules-required-max-10-tags-min","Rules: required & max 10 tags & min 5 tags"),rules:[e.TagRules.required(),e.TagRules.min(5),e.TagRules.max(10)],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const H=$(A,[["render",G]]),J=`<template>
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
`,rr={title:"Shared/Components/Input fields/TagField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Tags"}},m={render:()=>h(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},p={render:()=>h(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},ar=["Default","Variations","Rules"];var g,v,f;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Tags"
  }
}`,...(f=(v=d.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var c,F,T;m.parameters={...m.parameters,docs:{...(c=m.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(TagFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldVariationsSource } } }
}`,...(T=(F=m.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var S,b,V;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(TagFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TagFieldRulesSource } } }
}`,...(V=(b=p.parameters)==null?void 0:b.docs)==null?void 0:V.source}}};export{d as Default,p as Rules,m as Variations,ar as __namedExportsOrder,rr as default};
