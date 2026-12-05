import{ag as v,r,ah as F,ao as T,ai as b,ak as o,b as t,ap as S,aq as V,c as N,A as R,a9 as A}from"./iframe-oAv8dEFM.js";import a from"./FSTimeField-Bw658AuW.js";import{C as H}from"./useColors-eGSZYKOI.js";import{F as $}from"./FSCol-Fo5HCwXK.js";import{_ as m}from"./FSDivider-CeT9rKyS.js";import{_ as w}from"./FSText-t5kZgSLR.js";import{b as J}from"./rules-BNiP-M58.js";import{_ as I}from"./FSForm-7A2cEX_t.js";import{_ as K}from"./FSRow-CRUcO92-.js";import{_ as M}from"./FSButton-DaV9d4P0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-C1qzD7Px.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./FSSpan-CYzsXPBG.js";import"./useBreakpoints-6lQKgfvh.js";import"./useSlots-ouNS1fsA.js";import"./useRules-E1O2eHb7.js";import"./attrs-MHE5gvkP.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./index-CAsRS_M4.js";import"./transition-COAzpLhB.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./VIcon-BJBJIl9v.js";import"./color-LjPVRfow.js";import"./size-U9D4Kv4N.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./intersectionObserver-BX5KGs6d.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./props-CkbQL5BV.js";import"./FSSelectField-CF0TUW8t.js";import"./FSDialogMenu-CP2Uy8pp.js";import"./FSCard-T9mqilgC.js";import"./FSRouterLink-CI9owGAj.js";import"./css-igWhbTIH.js";import"./VProgressCircular-DNtaXojr.js";import"./VDialog-9syCAXyb.js";import"./VOverlay-BZKjxyJd.js";import"./lazy-VM6Nyvd9.js";import"./router-BGxYELLb.js";import"./scopeId-D9vUVxif.js";import"./dialog-transition-pIioGp8Z.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./VSlideGroup-Du0sy0sA.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSToggleSet-DpFwrKpP.js";import"./FSWrapGroup-B6mEe5Uv.js";import"./FSCheckbox-BsnONK3X.js";import"./FSIcon-BK3rZzTK.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";import"./FSFadeOut-BXXfyasS.js";import"./FSLoader-B8gu8hjI.js";import"./elevation-BULy9RU2.js";import"./FSRadio-DdKMLyh7.js";import"./VSelect-CL9jcazU.js";import"./VList-B5Y98ti5.js";import"./border-Cyp14hOr.js";import"./variant-84WWR8Mc.js";import"./VImg-C-KWeV-r.js";import"./VMenu-Zz7coeTt.js";import"./time-DUUq_6gG.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-ZPkpVwm_.js";import"./startOfDay-C4pDH4rb.js";const Y=v({name:"TimeFieldVariations",setup(){const e=r(null),i=r(3600),l=r(691200);return{ColorEnum:H,value1:e,value2:i,value3:l}}});function j(e,i,l,u,x,y){return T(),b($,null,{default:o(()=>[t(w,{font:"text-h2",color:e.ColorEnum.Error},{default:o(()=>[S(V(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),t(a,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=n=>e.value1=n)},null,8,["label","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=n=>e.value3=n)},null,8,["label","description","modelValue"])]),_:1})}const z=F(Y,[["render",j]]),G=`<template>
  <FSCol>
    <FSText
      font="text-h2"
      :color="ColorEnum.Error"
    >
      {{ $tr("ui.examples.deprecated-use-fstimestepfield-instead", "DEPRECATED : use FSTimeStepField instead") }}
    </FSText>
    <FSTimeField
      :label="$tr('ui.examples.time', 'Time')"
      v-model="value1"
    />
    <FSDivider />
    <FSTimeField
      :label="$tr('ui.examples.required-time-with-description', 'Required time, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSTimeField
      :label="$tr('ui.examples.disabled-time-with-description', 'Disabled time, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TimeFieldVariations",
  setup() {
    const value1 = ref<number | null>(null);
    const value2 = ref(3600);
    const value3 = ref(691200);

    return {
      ColorEnum,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Q=v({name:"TimeFieldRules",setup(){const e=r(!1),i=r(null),l=r(3660),u=r(null);return{TimeRules:J,valid:e,value1:i,value2:l,value3:u}}});function W(e,i,l,u,x,y){return T(),b(I,{modelValue:e.valid,"onUpdate:modelValue":i[3]||(i[3]=n=>e.valid=n)},{default:o(()=>[t($,null,{default:o(()=>[t(K,null,{default:o(()=>[t(w,null,{default:o(()=>[S(" Form validity: "+V(e.valid??"false"),1)]),_:1})]),_:1}),t(m),t(a,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TimeRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.rules-max-120-seconds","Rules: max 120 seconds"),rules:[e.TimeRules.max(120)],modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.rules-required-max-7200-seconds-min","Rules: required & max 7200 seconds & min 3600 seconds"),rules:[e.TimeRules.required(),e.TimeRules.max(7200),e.TimeRules.min(3600)],required:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const X=F(Q,[["render",W]]),Z=`<template>
  <FSForm
    v-model="valid"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSTimeField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[TimeRules.required()]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSTimeField
        :label="$tr('ui.examples.rules-max-120-seconds', 'Rules: max 120 seconds')"
        :rules="[TimeRules.max(120)]"
        v-model="value2"
      />
      <FSDivider />
      <FSTimeField
        :label="$tr('ui.examples.rules-required-max-7200-seconds-min', 'Rules: required & max 7200 seconds & min 3600 seconds')"
        :rules="[TimeRules.required(), TimeRules.max(7200), TimeRules.min(3600)]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TimeRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TimeFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<number | null>(null);
    const value2 = ref(3660);
    const value3 = ref<number | null>(null);

    return {
      TimeRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,_=v({name:"TimeFieldEmptiedPart",setup(){const e=r(259200),i=N(()=>JSON.stringify(e.value));return{seconds:e,valueLabel:i,onReset:()=>{e.value=null}}}});function ee(e,i,l,u,x,y){return T(),b($,null,{default:o(()=>[t(a,{label:e.$tr("ui.examples.duration","Duration"),modelValue:e.seconds,"onUpdate:modelValue":i[0]||(i[0]=n=>e.seconds=n)},null,8,["label","modelValue"]),t(w,null,{default:o(()=>[S(V(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),t(M,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const ie=F(_,[["render",ee]]),te=`<template>
  <FSCol>
    <FSTimeField
      :label="$tr('ui.examples.duration', 'Duration')"
      v-model="seconds"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", valueLabel) }}
    </FSText>
    <FSButton
      :label="$tr('ui.examples.reset', 'Reset')"
      @click="onReset"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";


// Champ composé : vider une partie émet \`null\` et garde les autres affichées ; « Reset » (\`null\` venu du parent) vide
// tout le champ.
export default defineComponent({
  name: "TimeFieldEmptiedPart",
  setup() {
    const seconds = ref<number | null>(3 * 86400);

    const valueLabel = computed((): string => JSON.stringify(seconds.value));

    const onReset = (): void => {
      seconds.value = null;
    };

    return {
      seconds,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;A();const{expect:s}=__STORYBOOK_MODULE_TEST__,gi={title:"Shared/Components/Input fields/TimeField",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Time"}},p={render:()=>R(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},c={render:()=>R(X),parameters:{controls:{disable:!0},docs:{source:{code:Z}}}},f={render:()=>R(ie),parameters:{controls:{disable:!0},docs:{source:{code:te}}},play:async({canvas:e,userEvent:i})=>{const l=await e.findByDisplayValue("3");await i.clear(l),await s(e.getByText("Value: null")).toBeVisible(),await s(e.getByText(/^Days?$/)).toBeVisible(),await i.type(l,"5"),await s(await e.findByText("Value: 432000")).toBeVisible(),await i.click(e.getByRole("button",{name:"Reset"})),await s(await e.findByText("Value: null")).toBeVisible(),await s(l).toHaveValue(""),await s(e.getByText(/^Seconds?$/)).toBeVisible()}},Ei=["Default","Variations","Rules","EmptiedPart"];var B,C,g;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: "Time"
  }
}`,...(g=(C=d.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var E,D,q;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}`,...(q=(D=p.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var h,k,P;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}`,...(P=(k=c.parameters)==null?void 0:k.docs)==null?void 0:P.source}}};var U,O,L;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(TimeFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const time = await canvas.findByDisplayValue("3");
    await userEvent.clear(time);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByText(/^Days?$/)).toBeVisible();
    await userEvent.type(time, "5");
    await expect(await canvas.findByText("Value: 432000")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(time).toHaveValue("");
    await expect(canvas.getByText(/^Seconds?$/)).toBeVisible();
  }
}`,...(L=(O=f.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};export{d as Default,f as EmptiedPart,c as Rules,p as Variations,Ei as __namedExportsOrder,gi as default};
