import{ag as b,r as g,c as B,ah as x,ao as F,ai as w,ak as l,b as m,ap as E,aq as _,B as R,s as $}from"./iframe-BuabV4aR.js";import p from"./FSTimeStepField-BZtiJ9f5.js";import{a as C}from"./properties-BMq2UD_t.js";import{T as D}from"./times-CqUFey1a.js";import{_ as h}from"./FSButton-D5PQo3XK.js";import{F as k}from"./FSCol-6ZnQ5Nna.js";import{_ as P}from"./FSText-DyAHu9ZO.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-Dq-22kkC.js";import"./FSTextField-BJ2yJvo3.js";import"./FSBaseField-DyliRPQz.js";import"./FSSpan-P1VVDxmF.js";import"./useBreakpoints-CHtCcuGl.js";import"./useSlots-CXGi5-BT.js";import"./FSRow-YYPS-wX9.js";import"./css-Ct5Cx4CD.js";import"./useRules-FU8jjCOW.js";import"./useColors-Bp5teqI9.js";import"./VInput-ClyGyYdF.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./intersectionObserver-BGzEi87u.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-LqNL-8N0.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BxvQhn90.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSIcon-L7xyclwD.js";import"./FSCard-3HVhtEPx.js";import"./VProgressCircular-CEAjdkQu.js";import"./FSSelectField-Dn_pO1OS.js";import"./FSDialogMenu-PAMMYnD4.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./dialog-transition-D3cSt0On.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./time-CbnU4PcX.js";const O=b({name:"TimeStepFieldEmptiedPart",setup(){const e=g({value:3,unit:D.Day}),t=B(()=>JSON.stringify(e.value));return{timeStep:e,valueLabel:t,onReset:()=>{e.value=null}}}});function L(e,t,i,H,J,q){return F(),w(k,null,{default:l(()=>[m(p,{label:e.$tr("ui.examples.time-step","Time step"),modelValue:e.timeStep,"onUpdate:modelValue":t[0]||(t[0]=V=>e.timeStep=V)},null,8,["label","modelValue"]),m(P,null,{default:l(()=>[E(_(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),m(h,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const U=x(O,[["render",L]]),N=`<template>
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
