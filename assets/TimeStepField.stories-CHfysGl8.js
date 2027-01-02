import{ap as b,r as g,c as B,aw as x,aD as F,ax as w,az as l,b as m,aE as E,aF as _,B as R,s as $}from"./iframe-DE0PSNpF.js";import p from"./FSTimeStepField-DhoVVV6R.js";import{a as C}from"./properties-BMq2UD_t.js";import{T as D}from"./times-CqUFey1a.js";import{_ as P}from"./FSButton-C8y4Fd45.js";import{F as h}from"./FSCol-SFln5q6S.js";import{_ as k}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-BZ9cyFE4.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useRules-BZhNjTTp.js";import"./useColors-Fl1lmcuN.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-DzL5lq06.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSIcon-D691SAmY.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./FSSelectField-DUf-nPuu.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./dialog-transition-PBeQc2dR.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./FSRadio-B_PkJHwQ.js";import"./VSelect-uoFXS5JY.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VMenu-BeNx_Y0H.js";import"./time-6P37cY7x.js";const O=b({name:"TimeStepFieldEmptiedPart",setup(){const e=g({value:3,unit:D.Day}),t=B(()=>JSON.stringify(e.value));return{timeStep:e,valueLabel:t,onReset:()=>{e.value=null}}}});function L(e,t,i,H,J,z){return F(),w(h,null,{default:l(()=>[m(p,{label:e.$tr("ui.examples.time-step","Time step"),modelValue:e.timeStep,"onUpdate:modelValue":t[0]||(t[0]=V=>e.timeStep=V)},null,8,["label","modelValue"]),m(k,null,{default:l(()=>[E(_(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),m(P,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const U=x(O,[["render",L]]),N=`<template>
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
`;$();const{expect:a}=__STORYBOOK_MODULE_TEST__,st={title:"Shared/Components/Input fields/TimeStepField",component:p,tags:["autodocs"],argTypes:{...C(p),rules:{control:{type:"select"}}}},o={args:{modelValue:{unit:4,value:1}},render:e=>({components:{FSTimeStepField:p},setup(){return{args:e}},template:`
    <FSTimeStepField
      v-model="args.modelValue"
      v-bind="args"
    />`})},r={args:{label:"Time step",modelValue:null}},n={render:()=>R(U),parameters:{controls:{disable:!0},docs:{source:{code:N}}},play:async({canvas:e,userEvent:t})=>{const i=await e.findByDisplayValue("3");await t.clear(i),await a(e.getByText("Value: null")).toBeVisible(),await a(e.getByText(/^Days?$/)).toBeVisible(),await t.type(i,"5"),await a(await e.findByText('Value: {"value":5,"unit":5}')).toBeVisible(),await t.click(e.getByRole("button",{name:"Reset"})),await a(await e.findByText("Value: null")).toBeVisible(),await a(i).toHaveValue(""),await a(e.getByText(/^Seconds?$/)).toBeVisible()}},ut=["Default","Empty","EmptiedPart"];var s,u,d;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(y=(f=n.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{o as Default,n as EmptiedPart,r as Empty,ut as __namedExportsOrder,st as default};
