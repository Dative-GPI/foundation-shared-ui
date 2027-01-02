import{ap as O,r as l,aw as T,aD as h,ax as H,az as x,b as r,B as W,s as $}from"./iframe-DE0PSNpF.js";import{a as L,b as z}from"./properties-BMq2UD_t.js";import{_ as A}from"./FSSlider-DnNNzTgo.js";import{_ as a}from"./FSClock-C_APKu73.js";import{F as K}from"./FSCol-SFln5q6S.js";import{_ as c}from"./FSDivider-_22DEC3e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./useColors-Fl1lmcuN.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./attrs-MHE5gvkP.js";import"./VSlider-XtvV537S.js";import"./VSliderTrack-Cli8tD1g.js";import"./elevation-DGIbz1Az.js";import"./index-DQCVmCfB.js";import"./rounded-DdyJDo-i.js";import"./VLabel-B2mtnjlP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./FSText-BHJjQfdE.js";const M=O({name:"ClockVariations",setup(){const e=l(0),n=l(36e5),t=l(459e5),s=l(72e5);return{value1:e,value2:n,value3:t,value4:s}}});function N(e,n,t,s,q,G){return h(),H(K,{gap:"20px"},{default:x(()=>[r(a,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=o=>e.value1=o),slider:!0},null,8,["modelValue"]),r(c),r(a,{modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=o=>e.value2=o),slider:!0},null,8,["modelValue"]),r(c),r(a,{modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=o=>e.value3=o),slider:!1},null,8,["modelValue"]),r(c),r(a,{modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=o=>e.value4=o),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const R=T(M,[["render",N]]),Y=`<template>
  <FSCol
    gap="20px"
  >
    <FSClock
      v-model="value1"
      :slider="true"
    />
    <FSDivider />
    <FSClock
      v-model="value2"
      :slider="true"
    />
    <FSDivider />
    <FSClock
      v-model="value3"
      :slider="false"
    />
    <FSDivider />
    <FSClock
      v-model="value4"
      :disabled="true"
      :slider="true"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ClockVariations",
  setup() {
    const value1 = ref(0);
    const value2 = ref(3600000);
    const value3 = ref(45900000);
    const value4 = ref(7200000);

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`;$();const{expect:v,fn:j}=__STORYBOOK_MODULE_TEST__,$e={title:"Shared/Components/Clock",component:a,tags:["autodocs"],argTypes:{...z([A],a),...L(a)}},i={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:a},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},d={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:a},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},m={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:a},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},u={render:()=>W(R),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},p={args:{modelValue:510*60*1e3,"onUpdate:modelValue":j()},render:e=>({components:{FSClock:a},setup(){const n=l(e.modelValue);return{args:e,value:n}},template:'<FSClock v-bind="args" v-model="value" />'}),play:async({canvas:e,userEvent:n,args:t})=>{const s=await e.findByDisplayValue("08");await v(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await n.type(s,"9",{initialSelectionStart:0,initialSelectionEnd:2}),await v(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await v(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(570*60*1e3)}},Le=["Default","WithoutSlider","Disabled","Variations","EmitsOnlyOnChange"];var S,V,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    modelValue: 3600000,
    slider: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(g=(V=i.parameters)==null?void 0:V.docs)==null?void 0:g.source}}};var C,f,k;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    modelValue: 5400000,
    slider: false
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(k=(f=d.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var F,b,y;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    modelValue: 7200000,
    slider: true,
    disabled: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(y=(b=m.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var U,w,B;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(ClockVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ClockVariationsSource } } }
}`,...(B=(w=u.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var D,E,_;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    modelValue: (8 * 60 + 30) * 60 * 1000,
    "onUpdate:modelValue": fn()
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      const value = ref(args.modelValue);
      return { args, value };
    },
    template: \`<FSClock v-bind="args" v-model="value" />\`
  }),
  play: async ({ canvas, userEvent, args }) => {
    const hours = await canvas.findByDisplayValue("08");
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.type(hours, "9", { initialSelectionStart: 0, initialSelectionEnd: 2 });
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith((9 * 60 + 30) * 60 * 1000);
  }
}`,...(_=(E=p.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};export{i as Default,m as Disabled,p as EmitsOnlyOnChange,u as Variations,d as WithoutSlider,Le as __namedExportsOrder,$e as default};
