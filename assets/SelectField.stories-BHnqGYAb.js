import{ac as w,r,ah as y,ao as h,ai as D,ak as p,b as i,ap as A,aq as U,A as C}from"./iframe-ExwPJFd7.js";import{F as n}from"./FSSelectField-DZvqv2JA.js";import{F as k}from"./FSCol-OvhJ4lbn.js";import{_ as s}from"./FSDivider-DjtfVboC.js";import{S as O}from"./rules-BlgYJ94M.js";import{_ as x}from"./FSForm-Dpwya1p2.js";import{_ as T}from"./FSRow-BDUIMMGj.js";import{_ as B}from"./FSText-XDVhCmI3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./anchor-BoHI9Jfw.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./transition-1lzuOnyA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./VDefaultsProvider-FPpERqd3.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./FSBaseField-CVvc-bdr.js";import"./FSTextField-YHYXlvvx.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./rounded-DnMIT-T1.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DF7WFymb.js";import"./times-CqUFey1a.js";import"./useDateFormat-D4EsCDs-.js";import"./startOfDay-C4pDH4rb.js";const H=w({name:"SelectFieldVariations",setup(){const e=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),a=r(null),m=r(["0","1","2"]),u=r("2"),o=r("2");return{items:e,value1:l,value2:a,value3:m,value4:u,value5:o}}});function M(e,l,a,m,u,o){return h(),D(k,null,{default:p(()=>[i(n,{label:e.$tr("ui.examples.select","Select"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),i(n,{label:e.$tr("ui.examples.select-with-suffix","Select with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:200,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","description","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-select-with-description","Disabled select, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","description","items","modelValue"])]),_:1})}const N=y(H,[["render",M]]),W=`<template>
  <FSCol>
    <FSSelectField
      :label="$tr('ui.examples.select', 'Select')"
      :items="items"
      v-model="value1"
    />
    <FSSelectField
      :label="$tr('ui.examples.select-with-suffix', 'Select with suffix')"
      :suffix="$tr('ui.examples.hello-there', 'Hello there')"
      :items="items"
      v-model="value2"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.multiple-select', 'Multiple select')"
      :items="items"
      :multiple="true"
      :maxWidth="200"
      v-model="value3"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.required-select-with-description', 'Required select, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :items="items"
      v-model="value4"
    />
    <FSDivider />
    <FSSelectField
      :label="$tr('ui.examples.disabled-select-with-description', 'Disabled select, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      :items="items"
      v-model="value5"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "SelectFieldVariations",
  setup() {
    const items = Array.from(Array(5).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${i + 1}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref(["0", "1", "2"]);
    const value4 = ref("2");
    const value5 = ref("2");

    return {
      items,
      value1,
      value2,
      value3,
      value4,
      value5
    };
  }
});
<\/script>
`,E=w({name:"SelectFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(o=>({id:o.toString(),label:`Option ${o+1}`})),a=r(null),m=r([]),u=r([]);return{SelectRules:O,items:l,valid:e,value1:a,value2:m,value3:u}}});function I(e,l,a,m,u,o){return h(),D(x,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=t=>e.valid=t),variant:"standard"},{default:p(()=>[i(k,null,{default:p(()=>[i(T,null,{default:p(()=>[i(B,null,{default:p(()=>[A(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),i(s),i(n,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.SelectRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.SelectRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.SelectRules.required(),e.SelectRules.min(2),e.SelectRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const j=y(E,[["render",I]]),z=`<template>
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
      <FSSelectField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[SelectRules.required()]"
        :items="items"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSSelectField
        :label="$tr('ui.examples.rules-min-2-options', 'Rules: min 2 options')"
        :rules="[SelectRules.min(2)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSSelectField
        :label="$tr('ui.examples.rules-required-min-2-options-max', 'Rules: required & min 2 options & max 3 options')"
        :rules="[SelectRules.required(), SelectRules.min(2), SelectRules.max(3)]"
        :items="items"
        :multiple="true"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { SelectRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SelectFieldRules",
  setup() {
    const valid = ref(false);
    const items = Array.from(Array(5).keys()).map(i => ({
      id: i.toString(),
      label: \`Option \${i + 1}\`
    }));
    const value1 = ref<string | null>(null);
    const value2 = ref<string[]>([]);
    const value3 = ref<string[]>([]);

    return {
      SelectRules,
      items,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,dl={title:"Shared/Components/Input fields/SelectField",component:n,args:{items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]},tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Select"}},c={render:()=>C(N),parameters:{controls:{disable:!0},docs:{source:{code:W}}}},S={render:()=>C(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},cl=["Default","Variations","Rules"];var v,f,F;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Select"
  }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var b,V,$;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(SelectFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldVariationsSource } } }
}`,...($=(V=c.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var R,q,g;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(SelectFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldRulesSource } } }
}`,...(g=(q=S.parameters)==null?void 0:q.docs)==null?void 0:g.source}}};export{d as Default,S as Rules,c as Variations,cl as __namedExportsOrder,dl as default};
