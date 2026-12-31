import{ah as v,r as l,am as F,at as T,an as b,ap as o,b as i,au as S,av as V,c as N,B as R,s as A}from"./iframe-QyqT_2C4.js";import a from"./FSTimeField-Cd9y4Q_T.js";import{C as H}from"./useColors-ZRmFGePm.js";import{F as $}from"./FSCol-DMOCFiX8.js";import{_ as m}from"./FSDivider-7h8uJh5O.js";import{_ as w}from"./FSText-D3E8ajF9.js";import{b as J}from"./rules-T_AAHVU9.js";import{_ as I}from"./FSForm-Dh_rjLEa.js";import{_ as K}from"./FSRow-xJ-qW8-Z.js";import{_ as M}from"./FSButton-YORmWKyJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-D1kynqJP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./useRules-DQKIhHe6.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-RJwDVFlA.js";import"./css-1aRicoCy.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSIcon-DWFB6_mQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./FSSelectField-CdwTEbqX.js";import"./FSDialogMenu-Ddivi6QP.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./dialog-transition-D20JI_Hb.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./time-CL-oOhFr.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-D2ofqUhJ.js";import"./startOfDay-C4pDH4rb.js";const Y=v({name:"TimeFieldVariations",setup(){const e=l(null),t=l(3600),r=l(691200);return{ColorEnum:H,value1:e,value2:t,value3:r}}});function j(e,t,r,u,x,y){return T(),b($,null,{default:o(()=>[i(w,{font:"text-h2",color:e.ColorEnum.Error},{default:o(()=>[S(V(e.$tr("ui.examples.deprecated-use-fstimestepfield-instead","DEPRECATED : use FSTimeStepField instead")),1)]),_:1},8,["color"]),i(a,{label:e.$tr("ui.examples.time","Time"),modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=n=>e.value1=n)},null,8,["label","modelValue"]),i(m),i(a,{label:e.$tr("ui.examples.required-time-with-description","Required time, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=n=>e.value2=n)},null,8,["label","description","modelValue"]),i(m),i(a,{label:e.$tr("ui.examples.disabled-time-with-description","Disabled time, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=n=>e.value3=n)},null,8,["label","description","modelValue"])]),_:1})}const z=F(Y,[["render",j]]),G=`<template>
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
`,Q=v({name:"TimeFieldRules",setup(){const e=l(!1),t=l(null),r=l(3660),u=l(null);return{TimeRules:J,valid:e,value1:t,value2:r,value3:u}}});function W(e,t,r,u,x,y){return T(),b(I,{modelValue:e.valid,"onUpdate:modelValue":t[3]||(t[3]=n=>e.valid=n)},{default:o(()=>[i($,null,{default:o(()=>[i(K,null,{default:o(()=>[i(w,null,{default:o(()=>[S(" Form validity: "+V(e.valid??"false"),1)]),_:1})]),_:1}),i(m),i(a,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.TimeRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=n=>e.value1=n)},null,8,["label","rules","modelValue"]),i(m),i(a,{label:e.$tr("ui.examples.rules-max-120-seconds","Rules: max 120 seconds"),rules:[e.TimeRules.max(120)],modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=n=>e.value2=n)},null,8,["label","rules","modelValue"]),i(m),i(a,{label:e.$tr("ui.examples.rules-required-max-7200-seconds-min","Rules: required & max 7200 seconds & min 3600 seconds"),rules:[e.TimeRules.required(),e.TimeRules.max(7200),e.TimeRules.min(3600)],required:!0,modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=n=>e.value3=n)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const X=F(Q,[["render",W]]),Z=`<template>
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
`,_=v({name:"TimeFieldEmptiedPart",setup(){const e=l(259200),t=N(()=>JSON.stringify(e.value));return{seconds:e,valueLabel:t,onReset:()=>{e.value=null}}}});function ee(e,t,r,u,x,y){return T(),b($,null,{default:o(()=>[i(a,{label:e.$tr("ui.examples.duration","Duration"),modelValue:e.seconds,"onUpdate:modelValue":t[0]||(t[0]=n=>e.seconds=n)},null,8,["label","modelValue"]),i(w,null,{default:o(()=>[S(V(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),i(M,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const te=F(_,[["render",ee]]),ie=`<template>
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
`;A();const{expect:s}=__STORYBOOK_MODULE_TEST__,Dt={title:"Shared/Components/Input fields/TimeField",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Time"}},p={render:()=>R(z),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},c={render:()=>R(X),parameters:{controls:{disable:!0},docs:{source:{code:Z}}}},f={render:()=>R(te),parameters:{controls:{disable:!0},docs:{source:{code:ie}}},play:async({canvas:e,userEvent:t})=>{const r=await e.findByDisplayValue("3");await t.clear(r),await s(e.getByText("Value: null")).toBeVisible(),await s(e.getByText(/^Days?$/)).toBeVisible(),await t.type(r,"5"),await s(await e.findByText("Value: 432000")).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await s(await e.findByText("Value: null")).toBeVisible(),await s(r).toHaveValue(""),await s(e.getByText(/^Seconds?$/)).toBeVisible()}},qt=["Default","Variations","Rules","EmptiedPart"];var B,C,g;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: "Time"
  }
}`,...(g=(C=d.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var E,D,q;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => h(TimeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldVariationsSource } } }
}`,...(q=(D=p.parameters)==null?void 0:D.docs)==null?void 0:q.source}}};var h,P,k;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(TimeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeFieldRulesSource } } }
}`,...(k=(P=c.parameters)==null?void 0:P.docs)==null?void 0:k.source}}};var U,O,L;f.parameters={...f.parameters,docs:{...(U=f.parameters)==null?void 0:U.docs,source:{originalSource:`{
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
}`,...(L=(O=f.parameters)==null?void 0:O.docs)==null?void 0:L.source}}};export{d as Default,f as EmptiedPart,c as Rules,p as Variations,qt as __namedExportsOrder,Dt as default};
