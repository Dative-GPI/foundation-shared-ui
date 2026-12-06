import{ag as b,r as g,c as B,ah as x,ao as F,ai as w,ak as l,b as m,ap as E,aq as _,B as R,s as $}from"./iframe-DoguCnDT.js";import p from"./FSTimeStepField-CCo3rwl2.js";import{a as C}from"./properties-Bh9z9y1n.js";import{T as D}from"./times-CqUFey1a.js";import{_ as h}from"./FSButton-mHowgoy2.js";import{F as k}from"./FSCol-DuOouvE0.js";import{_ as P}from"./FSText-D9OKyW96.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-BWhiaUER.js";import"./FSTextField-C2LmLqAW.js";import"./FSBaseField-DlE3ee2P.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSRow-Co8OG1sE.js";import"./css-BaKaIkvX.js";import"./useRules-Cke-WDiv.js";import"./useColors-Nn-Ebeul.js";import"./VInput-BGMwlsgs.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./index-cQ2iVleI.js";import"./transition-C0LXpayv.js";import"./density-N5OpSi91.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BZzRQgNb.js";import"./VField-D9hNDIgc.js";import"./VLabel-C71MA_Rx.js";import"./loader-D72vtMCP.js";import"./VProgressLinear-C4NRV5g4.js";import"./intersectionObserver-Cakl-7bM.js";import"./anchor-BME67w2n.js";import"./rounded-C3YCgItP.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-XV_67NoA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bhxp-mXz.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Bytc-HC4.js";import"./FSRouterLink-T9G6uijv.js";import"./FSIcon-nyFs8vn8.js";import"./FSCard-rCJyisEe.js";import"./VProgressCircular-DCqkCBcB.js";import"./FSSelectField-CwycV9At.js";import"./FSDialogMenu-HG6FeJXi.js";import"./VDialog-DKZ8P4vX.js";import"./VOverlay-r0xMgYf7.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./dialog-transition-CrJtEv6t.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./VSlideGroup-BUaxQa5H.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSToggleSet-DCPFJaNK.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSCheckbox-CWcqkxt7.js";import"./VCheckboxBtn-Boll8EI0.js";import"./VSelectionControl-DG2DOV-V.js";import"./index-D-C7L1PN.js";import"./FSFadeOut-BRnH96d_.js";import"./FSLoader-DSiZwkit.js";import"./elevation-BrHeLl5T.js";import"./FSRadio-CA96BLFK.js";import"./VSelect-BmmLgxQz.js";import"./VList-3M_3x_l7.js";import"./border-HU3yxSm8.js";import"./variant-B0t8jK5k.js";import"./VImg-CPW-KmJl.js";import"./VMenu-WYNra0jb.js";import"./time-Cv9ATQdx.js";const O=b({name:"TimeStepFieldEmptiedPart",setup(){const e=g({value:3,unit:D.Day}),t=B(()=>JSON.stringify(e.value));return{timeStep:e,valueLabel:t,onReset:()=>{e.value=null}}}});function L(e,t,i,H,J,q){return F(),w(k,null,{default:l(()=>[m(p,{label:e.$tr("ui.examples.time-step","Time step"),modelValue:e.timeStep,"onUpdate:modelValue":t[0]||(t[0]=V=>e.timeStep=V)},null,8,["label","modelValue"]),m(P,null,{default:l(()=>[E(_(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),m(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const U=x(O,[["render",L]]),N=`<template>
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
