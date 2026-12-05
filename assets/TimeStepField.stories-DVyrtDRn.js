import{ag as b,r as g,c as B,ah as x,ao as F,ai as w,ak as l,b as m,ap as E,aq as _,A as R,a9 as $}from"./iframe-NOOuIVJP.js";import p from"./FSTimeStepField-CpYCMH92.js";import{a as C}from"./properties-Bh9z9y1n.js";import{T as D}from"./times-CqUFey1a.js";import{_ as h}from"./FSButton-iHA6xtM_.js";import{F as k}from"./FSCol-DTvp4F8g.js";import{_ as P}from"./FSText-CCa8W54v.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-CeGDqtyh.js";import"./FSTextField-yxpzpg68.js";import"./FSBaseField-BkOwd1uu.js";import"./FSSpan-D97HOzGb.js";import"./useBreakpoints-CfpCe0NK.js";import"./useSlots-CU67mdLL.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useColors-C6HoPENk.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./index-BS_pflUw.js";import"./transition-CbLADWSe.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./density-Df1sjp5q.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./intersectionObserver-B0YJ_XsX.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cf2gz_yp.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-Jn4Stq-P.js";import"./FSRouterLink-DTf7F-eB.js";import"./FSIcon-DFcSGj-g.js";import"./FSCard-GHn5GFDo.js";import"./VProgressCircular-DqV_n_Pr.js";import"./FSSelectField-CHh760QF.js";import"./FSDialogMenu-DToSUKZ3.js";import"./VDialog-t_d4cKGZ.js";import"./VOverlay-D-zfc0yy.js";import"./lazy-gPqAm9q-.js";import"./router-rhnz5ukw.js";import"./scopeId-D4Vcdz7m.js";import"./dialog-transition-DiV9jh_6.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./VSlideGroup-DTDrPNIu.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./FSFadeOut-DshEFHmU.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./FSRadio-B90MuacX.js";import"./VSelect-DYKgTZuz.js";import"./VList-DXMgK-VI.js";import"./border-Ku6wUD3-.js";import"./variant-DUzHwkW3.js";import"./VImg-cYISC_l7.js";import"./VMenu-BjaxdD8N.js";import"./time-C59E4ohd.js";const O=b({name:"TimeStepFieldEmptiedPart",setup(){const e=g({value:3,unit:D.Day}),t=B(()=>JSON.stringify(e.value));return{timeStep:e,valueLabel:t,onReset:()=>{e.value=null}}}});function L(e,t,i,H,J,q){return F(),w(k,null,{default:l(()=>[m(p,{label:e.$tr("ui.examples.time-step","Time step"),modelValue:e.timeStep,"onUpdate:modelValue":t[0]||(t[0]=V=>e.timeStep=V)},null,8,["label","modelValue"]),m(P,null,{default:l(()=>[E(_(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),m(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const U=x(O,[["render",L]]),N=`<template>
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
