import{ah as O,r as l,am as h,at as T,an as H,ap as x,b as r,B as W,s as $}from"./iframe-Bla3ysyI.js";import{a as L,b as A}from"./properties-BMq2UD_t.js";import{_ as K}from"./FSSlider-Jjk5CjHC.js";import{_ as o}from"./FSClock-Cz1uRF75.js";import{F as M}from"./FSCol-DWOHqMvw.js";import{_ as c}from"./FSDivider-gLepnCiM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useRules-B2xozqXz.js";import"./useColors-CvWdWTD-.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./attrs-MHE5gvkP.js";import"./VSlider-CPH2yeuC.js";import"./VSliderTrack-B68CNPOv.js";import"./elevation-DpnZQtOp.js";import"./index-BXs9pQTN.js";import"./rounded-BXn8TchD.js";import"./VLabel-BX9n1WbK.js";import"./useDateFormat-BB9jwz8y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./intersectionObserver-jrYND8Ec.js";import"./anchor-HyqRjU46.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./FSText-BSwaf2eJ.js";const N=O({name:"ClockVariations",setup(){const e=l(0),n=l(36e5),t=l(459e5),s=l(72e5);return{value1:e,value2:n,value3:t,value4:s}}});function R(e,n,t,s,z,G){return T(),H(M,{gap:"20px"},{default:x(()=>[r(o,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a),slider:!0},null,8,["modelValue"]),r(c),r(o,{modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=a=>e.value2=a),slider:!0},null,8,["modelValue"]),r(c),r(o,{modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value3=a),slider:!1},null,8,["modelValue"]),r(c),r(o,{modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=a=>e.value4=a),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const Y=h(N,[["render",R]]),j=`<template>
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
`;$();const{expect:v,fn:q}=__STORYBOOK_MODULE_TEST__,Ke={title:"Shared/Components/Clock",component:o,tags:["autodocs"],argTypes:{...A([K],o),...L(o)}},i={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},m={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},d={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},p={render:()=>W(Y),parameters:{controls:{disable:!0},docs:{source:{code:j}}}},u={args:{modelValue:510*60*1e3,"onUpdate:modelValue":q()},render:e=>({components:{FSClock:o},setup(){const n=l(e.modelValue);return{args:e,value:n}},template:'<FSClock v-bind="args" v-model="value" />'}),play:async({canvas:e,userEvent:n,args:t})=>{const s=await e.findByDisplayValue("08");await v(t["onUpdate:modelValue"]).not.toHaveBeenCalled(),await n.type(s,"9",{initialSelectionStart:0,initialSelectionEnd:2}),await v(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await v(t["onUpdate:modelValue"]).toHaveBeenLastCalledWith(570*60*1e3)}},Me=["Default","WithoutSlider","Disabled","Variations","EmitsOnlyOnChange"];var S,V,g;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
