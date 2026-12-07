import{ag as v,r as l,ah as F,ao as T,ai as b,ak as o,b as t,ap as S,aq as V,c as N,B as R,s as A}from"./iframe-Dq1Ehh4q.js";import a from"./FSTimeField-DrWQm911.js";import{C as H}from"./useColors-DxKxWZRM.js";import{F as $}from"./FSCol-DCvxQM3q.js";import{_ as m}from"./FSDivider-CJ76Yo4I.js";import{_ as w}from"./FSText-LAMX95Ai.js";import{b as J}from"./rules-Dvv51j3n.js";import{_ as I}from"./FSForm-BtbkIiYM.js";import{_ as K}from"./FSRow-DCXGlgzb.js";import{_ as M}from"./FSButton-D-jQhIIy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-BNQ-L8Vp.js";import"./FSTextField-BY01MaMW.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSpan-Cl21WZfD.js";import"./useBreakpoints-DSuMSXmM.js";import"./useSlots-BgZlUOGR.js";import"./useRules-TualVcx4.js";import"./VInput-Df3DLbaP.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./index-Bnthc0We.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./intersectionObserver-BG2eFXjj.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-3hTfohez.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DR_ZhA5S.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-B0oUM5uh.js";import"./css-B9V64UKu.js";import"./FSRouterLink-D8AawwqJ.js";import"./FSIcon-BmVDCr68.js";import"./FSCard-Clo5ybFh.js";import"./VProgressCircular-inKIda1-.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./dialog-transition-__XE_iwA.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./VSlideGroup-Bwy46KNo.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./time-CMS03Z1L.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-DJYqxELY.js";import"./startOfDay-C4pDH4rb.js";const Y=v({name:"TimeFieldVariations",setup(){const e=l(null),i=l(3600),r=l(691200);return{ColorEnum:H,value1:e,value2:i,value3:r}}});function j(e,i,r,u,x,y){return T(),b($,null,{default:o(()=>[t(w,{font:"text-h2",color:e.ColorEnum.Error},{default:o(()=>[S(V(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),t(a,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=n=>e.value1=n)},null,8,["label","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=n=>e.value3=n)},null,8,["label","description","modelValue"])]),_:1})}const z=F(Y,[["render",j]]),G=`<template>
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
`,Q=v({name:"TimeFieldRules",setup(){const e=l(!1),i=l(null),r=l(3660),u=l(null);return{TimeRules:J,valid:e,value1:i,value2:r,value3:u}}});function W(e,i,r,u,x,y){return T(),b(I,{modelValue:e.valid,"onUpdate:modelValue":i[3]||(i[3]=n=>e.valid=n)},{default:o(()=>[t($,null,{default:o(()=>[t(K,null,{default:o(()=>[t(w,null,{default:o(()=>[S(" Form validity: "+V(e.valid??"false"),1)]),_:1})]),_:1}),t(m),t(a,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TimeRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":i[0]||(i[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.rules-max-120-seconds","Rules: max 120 seconds"),rules:[e.TimeRules.max(120)],modelValue:e.value2,"onUpdate:modelValue":i[1]||(i[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),t(m),t(a,{label:e.$tr("ui.examples.rules-required-max-7200-seconds-min","Rules: required & max 7200 seconds & min 3600 seconds"),rules:[e.TimeRules.required(),e.TimeRules.max(7200),e.TimeRules.min(3600)],required:!0,modelValue:e.value3,"onUpdate:modelValue":i[2]||(i[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const X=F(Q,[["render",W]]),Z=`<template>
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
`,_=v({name:"TimeFieldEmptiedPart",setup(){const e=l(259200),i=N(()=>JSON.stringify(e.value));return{seconds:e,valueLabel:i,onReset:()=>{e.value=null}}}});function ee(e,i,r,u,x,y){return T(),b($,null,{default:o(()=>[t(a,{label:e.$tr("ui.examples.duration","Duration"),modelValue:e.seconds,"onUpdate:modelValue":i[0]||(i[0]=n=>e.seconds=n)},null,8,["label","modelValue"]),t(w,null,{default:o(()=>[S(V(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),t(M,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const ie=F(_,[["render",ee]]),te=`<template>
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
`;A();const{expect:s}=__STORYBOOK_MODULE_TEST__,Ei={title:"Shared/Components/Input fields/TimeField",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Time"}},p={render:()=>R(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},c={render:()=>R(X),parameters:{controls:{disable:!0},docs:{source:{code:Z}}}},f={render:()=>R(ie),parameters:{controls:{disable:!0},docs:{source:{code:te}}},play:async({canvas:e,userEvent:i})=>{const r=await e.findByDisplayValue("3");await i.clear(r),await s(e.getByText("Value: null")).toBeVisible(),await s(e.getByText(/^Days?$/)).toBeVisible(),await i.type(r,"5"),await s(await e.findByText("Value: 432000")).toBeVisible(),await i.click(e.getByRole("button",{name:"Reset"})),await s(await e.findByText("Value: null")).toBeVisible(),await s(r).toHaveValue(""),await s(e.getByText(/^Seconds?$/)).toBeVisible()}},Di=["Default","Variations","Rules","EmptiedPart"];var B,C,g;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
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
}`,...(L=(O=f.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};export{d as Default,f as EmptiedPart,c as Rules,p as Variations,Di as __namedExportsOrder,Ei as default};
