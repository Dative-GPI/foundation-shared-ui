import{ac as b,r as g,c as B,ah as x,ao as F,ai as w,ak as l,b as m,ap as E,aq as _,B as R,s as $}from"./iframe-DYrOfB0-.js";import p from"./FSTimeStepField-BfVlwvcs.js";import{a as C}from"./properties-BMq2UD_t.js";import{T as D}from"./times-CqUFey1a.js";import{_ as h}from"./FSButton-DTKiSQgP.js";import{F as k}from"./FSCol-DmvFj65y.js";import{_ as P}from"./FSText-MVCHgY9z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-BeOLz4Bq.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./FSSpan-De6pWvYa.js";import"./useBreakpoints-By5wChpW.js";import"./useSlots-rzjKwVv1.js";import"./FSRow-CngEgrH8.js";import"./css-DgSz3KQb.js";import"./useRules-CeVomHsU.js";import"./useColors-Da6DB1f5.js";import"./VInput-B-4dh-n6.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./index-BZmU3gUN.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./intersectionObserver-DA1T39dV.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BtvQJ-Nw.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSIcon-DBU9YXSn.js";import"./FSCard-2vAhYZlM.js";import"./VProgressCircular-B-ztZj6o.js";import"./FSSelectField-CSgDJUnP.js";import"./FSDialogMenu-Bk76Bq4s.js";import"./VDialog-pX8sYBrv.js";import"./VOverlay-3qQCghCn.js";import"./lazy-B1THSnbk.js";import"./router-J_LcR9uA.js";import"./scopeId-CYpU7zqZ.js";import"./dialog-transition-BR_t5EYr.js";import"./FSSlideGroup-DmwH1h3C.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./VSlideGroup-CKm7I6_N.js";import"./group-Cjp5G90B.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./FSCheckbox-DepDDl28.js";import"./VCheckboxBtn-DD8VNNo3.js";import"./VSelectionControl-BQTPg_B6.js";import"./index-Qb3EliSM.js";import"./FSFadeOut-B8XsoSHY.js";import"./FSLoader-FzBjhKub.js";import"./elevation-DyyD9Et5.js";import"./FSRadio-6psmSuXA.js";import"./VSelect-BROpFTIM.js";import"./VList-B3TUcUEW.js";import"./border-BdGu89EY.js";import"./variant-DJNjMTiY.js";import"./VImg-DWjBSeFs.js";import"./VMenu-BZwURk7r.js";import"./time-CKvAB1hw.js";const O=b({name:"TimeStepFieldEmptiedPart",setup(){const e=g({value:3,unit:D.Day}),t=B(()=>JSON.stringify(e.value));return{timeStep:e,valueLabel:t,onReset:()=>{e.value=null}}}});function L(e,t,i,H,J,q){return F(),w(k,null,{default:l(()=>[m(p,{label:e.$tr("ui.examples.time-step","Time step"),modelValue:e.timeStep,"onUpdate:modelValue":t[0]||(t[0]=V=>e.timeStep=V)},null,8,["label","modelValue"]),m(P,null,{default:l(()=>[E(_(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),m(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const U=x(O,[["render",L]]),N=`<template>
  <FSCol>
    <FSTimeStepField
      :label="$tr('ui.examples.time-step', 'Time step')"
      v-model="timeStep"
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

import { TimeUnit } from "@dative-gpi/foundation-shared-domain/enums";

// Champ composé : vider une partie émet \`null\` et garde les autres affichées ; « Reset » (\`null\` venu du parent) vide
// tout le champ.
export default defineComponent({
  name: "TimeStepFieldEmptiedPart",
  setup() {
    const timeStep = ref<{ value: number, unit: TimeUnit } | null>({ value: 3, unit: TimeUnit.Day });

    const valueLabel = computed((): string => JSON.stringify(timeStep.value));

    const onReset = (): void => {
      timeStep.value = null;
    };

    return {
      timeStep,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;$();const{expect:a}=__STORYBOOK_MODULE_TEST__,mt={title:"Shared/Components/Input fields/TimeStepField",component:p,tags:["autodocs"],argTypes:{...C(p),rules:{control:{type:"select"}}}},o={args:{modelValue:{unit:4,value:1}},render:e=>({components:{FSTimeStepField:p},setup(){return{args:e}},template:`
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />`})},r={args:{label:"Time step",modelValue:null}},n={render:()=>R(U),parameters:{controls:{disable:!0},docs:{source:{code:N}}},play:async({canvas:e,userEvent:t})=>{const i=await e.findByDisplayValue("3");await t.clear(i),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByText(/^Days?$/)).toBeVisible(),await t.type(i,"5"),await a(await e.findByText('Value: {"value":5,"unit":5}')).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(i).toHaveValue(""),await a(e.getByText(/^Seconds?$/)).toBeVisible()}},lt=["Default","Empty","EmptiedPart"];var s,u,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args : {
    modelValue: { unit: 4, value: 1 }
  },
  render: (args) => ({
    components: { FSTimeStepField },
    setup() {
      return { args };
    },
    template: \`
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />\`
  })
}`,...(d=(u=o.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var c,S,v;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Time step",
    modelValue: null
  }
}`,...(v=(S=r.parameters)==null?void 0:S.docs)==null?void 0:v.source}}};var T,f,y;n.parameters={...n.parameters,docs:{...(T=n.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(TimeStepFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: TimeStepFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const value = await canvas.findByDisplayValue("3");
    await userEvent.clear(value);
    await expect(canvas.getByText("Value: null")).toBeVisible();
    await expect(canvas.getByText(/^Days?$/)).toBeVisible();
    await userEvent.type(value, "5");
    await expect(await canvas.findByText(\`Value: {"value":5,"unit":5}\`)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(value).toHaveValue("");
    await expect(canvas.getByText(/^Seconds?$/)).toBeVisible();
  }
}`,...(y=(f=n.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{o as Default,n as EmptiedPart,r as Empty,lt as __namedExportsOrder,mt as default};
