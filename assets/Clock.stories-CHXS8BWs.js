import{ag as h,r as l,ah as T,ao as _,ai as H,ak as x,b as r,A as W,a9 as $}from"./iframe-ChWg1bO0.js";import{a as L,b as A}from"./properties-Bh9z9y1n.js";import{F as K}from"./FSSlider-ELN4DNnB.js";import{_ as n}from"./FSClock-qz8qxA98.js";import{F as M}from"./FSCol-COe1NFk4.js";import{_ as c}from"./FSDivider-Bmvk-BB1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSBaseField-DFU7FU2i.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./useColors-is7B3m9j.js";import"./attrs-MHE5gvkP.js";import"./VSlider-sAhdghil.js";import"./VSliderTrack-BAz4-UVh.js";import"./index-rGAyaoUO.js";import"./color-D4e_dZpm.js";import"./elevation-DiSDk9It.js";import"./index-DhraZP1z.js";import"./rounded-BtWJHexY.js";import"./VInput-qaCOmFrR.js";import"./VIcon-DaRJxL6b.js";import"./size-CngttphG.js";import"./transition-DD5wxsg9.js";import"./density-OKRASUA3.js";import"./VLabel-8FdqaVPU.js";import"./useDateFormat-iX-7WsXn.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-9HYFlmrp.js";import"./VField-CYL-nDWF.js";import"./loader-CNKicBFC.js";import"./VProgressLinear-CRlmVHwK.js";import"./intersectionObserver-D-TFQjrw.js";import"./anchor-CQZdfAWC.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C3GIxot4.js";import"./forwardRefs-C-GTDzx5.js";import"./index-DPanDaW9.js";import"./FSText-jFLrOBk9.js";const N=h({name:"ClockVariations",setup(){const e=l(0),a=l(36e5),t=l(459e5),s=l(72e5);return{value1:e,value2:a,value3:t,value4:s}}});function R(e,a,t,s,z,G){return _(),H(M,{gap:"20px"},{default:x(()=>[r(n,{modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=o=>e.value1=o),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=o=>e.value2=o),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=o=>e.value3=o),slider:!1},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value4,"onUpdate:modelValue":a[3]||(a[3]=o=>e.value4=o),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const Y=T(N,[["render",R]]),j=`<template>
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
`;$();const{expect:v,fn:q}=__STORYBOOK_MODULE_TEST__,Le={title:"Shared/Components/Clock",component:n,tags:["autodocs"],argTypes:{...A([K],n),...L(n)}},i={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},d={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},m={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},u={render:()=>W(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},p={args:{modelValue:510*60*1e3,"onUpdate:modelValue":q()},render:e=>({components:{FSClock:n},setup(){const a=l(e.modelValue);return{args:e,value:a}},template:'<FSClock v-bind="args" v-model="value" />'}),play:async({canvas:e,userEvent:a,args:t})=>{const s=await e.findByDisplayValue("08");await v(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.type(s,"9",{initialSelectionStart:0,initialSelectionEnd:2}),await v(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await v(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(570*60*1e3)}},Ae=["Default","WithoutSlider","Disabled","Variations","EmitsOnlyOnChange"];var S,V,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(B=(w=u.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var D,E,O;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(O=(E=p.parameters)==null?void 0:E.docs)==null?void 0:O.source}}};export{i as Default,m as Disabled,p as EmitsOnlyOnChange,u as Variations,d as WithoutSlider,Ae as __namedExportsOrder,Le as default};
