import{ai as O,r as l,an as T,au as h,ao as H,aq as x,b as r,B as W,s as $}from"./iframe-BNPwdpDM.js";import{a as L,b as q}from"./properties-BMq2UD_t.js";import{_ as A}from"./FSSlider-yvyH57bX.js";import{_ as n}from"./FSClock-9Un24KQt.js";import{F as K}from"./FSCol-XFdQJ_Q2.js";import{_ as c}from"./FSDivider-pf6DmaZj.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C7DTK866.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./FSBaseField-CB9ixHq7.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./useRules-BaEZxeq_.js";import"./useColors-E_Q6oA-h.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./attrs-MHE5gvkP.js";import"./VSlider-B16ZO0Pb.js";import"./VSliderTrack-B1SyZ6oJ.js";import"./elevation-BRAlpqDz.js";import"./index-CW-9kUM4.js";import"./rounded-BrsMGifT.js";import"./VLabel-BN-VgCSR.js";import"./useDateFormat-BXyvkYEW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./intersectionObserver-DbuePb3W.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./FSText-DeWK1YgR.js";const M=O({name:"ClockVariations",setup(){const e=l(0),o=l(36e5),t=l(459e5),s=l(72e5);return{value1:e,value2:o,value3:t,value4:s}}});function N(e,o,t,s,z,G){return h(),H(K,{gap:"20px"},{default:x(()=>[r(n,{modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=a=>e.value3=a),slider:!1},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=a=>e.value4=a),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const R=T(M,[["render",N]]),Y=`<template>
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
`;$();const{expect:v,fn:j}=__STORYBOOK_MODULE_TEST__,Ke={title:"Shared/Components/Clock",component:n,tags:["autodocs"],argTypes:{...q([A],n),...L(n)}},i={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},m={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},d={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},p={render:()=>W(R),parameters:{controls:{disable:!0},docs:{source:{code:Y}}}},u={args:{modelValue:510*60*1e3,"onUpdate:modelValue":j()},render:e=>({components:{FSClock:n},setup(){const o=l(e.modelValue);return{args:e,value:o}},template:'<FSClock v-bind="args" v-model="value" />'}),play:async({canvas:e,userEvent:o,args:t})=>{const s=await e.findByDisplayValue("08");await v(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await o.type(s,"9",{initialSelectionStart:0,initialSelectionEnd:2}),await v(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await v(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(570*60*1e3)}},Me=["Default","WithoutSlider","Disabled","Variations","EmitsOnlyOnChange"];var S,V,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(g=(V=i.parameters)==null?void 0:V.docs)==null?void 0:g.source}}};var C,f,k;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(k=(f=m.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var F,b,y;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(y=(b=d.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};var U,B,w;p.parameters={...p.parameters,docs:{...(U=p.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => h(ClockVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ClockVariationsSource } } }
}`,...(w=(B=p.parameters)==null?void 0:B.docs)==null?void 0:w.source}}};var D,E,_;u.parameters={...u.parameters,docs:{...(D=u.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(_=(E=u.parameters)==null?void 0:E.docs)==null?void 0:_.source}}};export{i as Default,d as Disabled,u as EmitsOnlyOnChange,p as Variations,m as WithoutSlider,Me as __namedExportsOrder,Ke as default};
