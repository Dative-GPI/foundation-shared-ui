import{ag as O,r as l,al as T,as as h,am as H,ao as x,b as r,B as W,s as $}from"./iframe-CkBeCRg1.js";import{a as L,b as A}from"./properties-BMq2UD_t.js";import{_ as K}from"./FSSlider-EDKifcNB.js";import{_ as n}from"./FSClock-Dx0gC5eO.js";import{F as M}from"./FSCol-DuxGvjN4.js";import{_ as c}from"./FSDivider-CdK55LpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useRules-C3IZK6GJ.js";import"./useColors-DXDGzb1e.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./attrs-MHE5gvkP.js";import"./VSlider-82z9d6_2.js";import"./VSliderTrack-D3UcNlBI.js";import"./elevation-CKTqC80q.js";import"./index-CnZgQ0jw.js";import"./rounded-5pa_Yr3u.js";import"./VLabel-fAt9ms3k.js";import"./useDateFormat-Bcmp5pMr.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./intersectionObserver-CbgPjvW6.js";import"./anchor-CeiV1w57.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./FSText-CyKReT4f.js";const N=O({name:"ClockVariations",setup(){const e=l(0),o=l(36e5),t=l(459e5),s=l(72e5);return{value1:e,value2:o,value3:t,value4:s}}});function R(e,o,t,s,z,G){return h(),H(M,{gap:"20px"},{default:x(()=>[r(n,{modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a),slider:!0},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=a=>e.value3=a),slider:!1},null,8,["modelValue"]),r(c),r(n,{modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=a=>e.value4=a),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const Y=T(N,[["render",R]]),j=`<template>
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
`;$();const{expect:v,fn:q}=__STORYBOOK_MODULE_TEST__,Ke={title:"Shared/Components/Clock",component:n,tags:["autodocs"],argTypes:{...A([K],n),...L(n)}},i={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:n},setup(){return{args:e}},template:`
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
    `})},p={render:()=>W(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},u={args:{modelValue:510*60*1e3,"onUpdate:modelValue":q()},render:e=>({components:{FSClock:n},setup(){const o=l(e.modelValue);return{args:e,value:o}},template:'<FSClock v-bind="args" v-model="value" />'}),play:async({canvas:e,userEvent:o,args:t})=>{const s=await e.findByDisplayValue("08");await v(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await o.type(s,"9",{initialSelectionStart:0,initialSelectionEnd:2}),await v(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await v(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(570*60*1e3)}},Me=["Default","WithoutSlider","Disabled","Variations","EmitsOnlyOnChange"];var S,V,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
