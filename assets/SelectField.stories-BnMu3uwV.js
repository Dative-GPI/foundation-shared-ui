import{aa as w,r,af as y,am as h,ag as D,ai as p,b as i,an as A,ao as U,A as C}from"./iframe-DRYd8-rE.js";import{F as n}from"./FSSelectField-Bt95Gh1P.js";import{F as O}from"./FSCol-DyMOPWAa.js";import{_ as s}from"./FSDivider-Dru8lwOF.js";import{S as k}from"./rules-CZCtsIPE.js";import{_ as x}from"./FSForm-D8xZ9aHv.js";import{_ as T}from"./FSRow-C30c82we.js";import{_ as B}from"./FSText-2XczAiWf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-MEi41mfd.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./VDialog-VtSNGK8W.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSToggleSet-DjAGuuxY.js";import"./FSWrapGroup-BlfIOkTh.js";import"./VInput-BfctrBtS.js";import"./density--IXOrkWl.js";import"./FSBaseField-4PjvRxbN.js";import"./FSTextField-X-ox9_qP.js";import"./useRules-DrjSgQ7q.js";import"./VTextField-CgLU4UZq.js";import"./VField-BP07NVnM.js";import"./VLabel-DHBCZRLN.js";import"./loader-cFGsCbZ9.js";import"./VProgressLinear-BGK88qyr.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./FSCheckbox-6VPDEYJ1.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./index-DqUDtr7i.js";import"./FSFadeOut-BZKVEkd3.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./FSRadio-CF0W97tV.js";import"./VSelect-Qf_gdd1z.js";import"./VList-3jtpHTpd.js";import"./border-C3aagDxB.js";import"./variant-ytOc7xQC.js";import"./VImg-CEcwWO9q.js";import"./VMenu-DX0_TvOK.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BEtQLySx.js";import"./times-CqUFey1a.js";import"./useDateFormat-UgmVtRyB.js";import"./startOfDay-C4pDH4rb.js";const H=w({name:"SelectFieldVariations",setup(){const e=Array.from(Array(5).keys()).map(t=>({id:t.toString(),label:`Option ${t+1}`})),l=r(null),a=r(null),m=r(["0","1","2"]),u=r("2"),o=r("2");return{items:e,value1:l,value2:a,value3:m,value4:u,value5:o}}});function M(e,l,a,m,u,o){return h(),D(O,null,{default:p(()=>[i(n,{label:e.$tr("ui.examples.select","Select"),items:e.items,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","items","modelValue"]),i(n,{label:e.$tr("ui.examples.select-with-suffix","Select with suffix"),suffix:e.$tr("ui.examples.hello-there","Hello there"),items:e.items,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","suffix","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.multiple-select","Multiple select"),items:e.items,multiple:!0,maxWidth:200,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.required-select-with-description","Required select, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,items:e.items,modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=t=>e.value4=t)},null,8,["label","description","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.disabled-select-with-description","Disabled select, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,items:e.items,modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=t=>e.value5=t)},null,8,["label","description","items","modelValue"])]),_:1})}const N=y(H,[["render",M]]),W=`<template>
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
`,E=w({name:"SelectFieldRules",setup(){const e=r(!1),l=Array.from(Array(5).keys()).map(o=>({id:o.toString(),label:`Option ${o+1}`})),a=r(null),m=r([]),u=r([]);return{SelectRules:k,items:l,valid:e,value1:a,value2:m,value3:u}}});function I(e,l,a,m,u,o){return h(),D(x,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=t=>e.valid=t),variant:"standard"},{default:p(()=>[i(O,null,{default:p(()=>[i(T,null,{default:p(()=>[i(B,null,{default:p(()=>[A(" Form validity: "+U(e.valid??"false"),1)]),_:1})]),_:1}),i(s),i(n,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.SelectRules.required()],items:e.items,required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=t=>e.value1=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-min-2-options","Rules: min 2 options"),rules:[e.SelectRules.min(2)],items:e.items,multiple:!0,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=t=>e.value2=t)},null,8,["label","rules","items","modelValue"]),i(s),i(n,{label:e.$tr("ui.examples.rules-required-min-2-options-max","Rules: required & min 2 options & max 3 options"),rules:[e.SelectRules.required(),e.SelectRules.min(2),e.SelectRules.max(3)],items:e.items,multiple:!0,required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=t=>e.value3=t)},null,8,["label","rules","items","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const j=y(E,[["render",I]]),z=`<template>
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
`,dl={title:"Shared/Components/Input fields/SelectField",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Select",items:[{id:"1",label:"Option 1"},{id:"2",label:"Option 2"},{id:"3",label:"Option 3"}]}},c={render:()=>C(N),parameters:{controls:{disable:!0},docs:{source:{code:W}}}},S={render:()=>C(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},cl=["Default","Variations","Rules"];var v,f,F;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Select",
    items: [
      { id: "1", label: "Option 1" },
      { id: "2", label: "Option 2" },
      { id: "3", label: "Option 3" }
    ]
  }
}`,...(F=(f=d.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var b,V,$;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(SelectFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldVariationsSource } } }
}`,...($=(V=c.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};var R,q,g;S.parameters={...S.parameters,docs:{...(R=S.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => h(SelectFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: SelectFieldRulesSource } } }
}`,...(g=(q=S.parameters)==null?void 0:q.docs)==null?void 0:g.source}}};export{d as Default,S as Rules,c as Variations,cl as __namedExportsOrder,dl as default};
