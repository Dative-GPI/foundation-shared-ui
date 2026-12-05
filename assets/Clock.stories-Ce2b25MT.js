import{ac as $,r as t,ah as y,ao as A,ai as B,ak as E,b as a,A as T}from"./iframe-ExwPJFd7.js";import{a as W,b as w}from"./properties-Qw-O9fbT.js";import{F as N}from"./FSSlider-BVcQ6dF_.js";import{_ as o}from"./FSClock-DvLkZJhU.js";import{F as O}from"./FSCol-OvhJ4lbn.js";import{_ as d}from"./FSDivider-DjtfVboC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BDUIMMGj.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./FSBaseField-CVvc-bdr.js";import"./FSSpan-DbrC5Ip0.js";import"./useSlots-fL82tTrx.js";import"./useColors-Chewymdx.js";import"./attrs-MHE5gvkP.js";import"./VSlider-CF8iIYbo.js";import"./VSliderTrack-BbyJjCz5.js";import"./index-2AM6l_Cl.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./index-BV6ewYxl.js";import"./rounded-DnMIT-T1.js";import"./VInput-BlUYXqLm.js";import"./VIcon-CxQ2aFm1.js";import"./size-Cb5ANOj1.js";import"./transition-1lzuOnyA.js";import"./density-U1A_NptW.js";import"./VLabel-WTQkzZ0o.js";import"./useDateFormat-D4EsCDs-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./intersectionObserver-CkC2d8G6.js";import"./anchor-BoHI9Jfw.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./FSText-XDVhCmI3.js";const _=$({name:"ClockVariations",setup(){const e=t(0),r=t(36e5),p=t(459e5),u=t(72e5);return{value1:e,value2:r,value3:p,value4:u}}});function h(e,r,p,u,x,z){return A(),B(O,{gap:"20px"},{default:E(()=>[a(o,{modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=n=>e.value1=n),slider:!0},null,8,["modelValue"]),a(d),a(o,{modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=n=>e.value2=n),slider:!0},null,8,["modelValue"]),a(d),a(o,{modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=n=>e.value3=n),slider:!1},null,8,["modelValue"]),a(d),a(o,{modelValue:e.value4,"onUpdate:modelValue":r[3]||(r[3]=n=>e.value4=n),disabled:!0,slider:!0},null,8,["modelValue"])]),_:1})}const j=y(_,[["render",h]]),q=`<template>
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
`,Te={title:"Shared/Components/Clock",component:o,tags:["autodocs"],argTypes:{...w([N],o),...W(o)}},l={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},s={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},m={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:o},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},i={render:()=>T(j),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},We=["Default","WithoutSlider","Disabled","Variations"];var c,v,S;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(S=(v=l.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var g,C,V;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(V=(C=s.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};var f,k,F;m.parameters={...m.parameters,docs:{...(f=m.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(F=(k=m.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};var b,D,U;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(ClockVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ClockVariationsSource } } }
}`,...(U=(D=i.parameters)==null?void 0:D.docs)==null?void 0:U.source}}};export{l as Default,m as Disabled,i as Variations,s as WithoutSlider,We as __namedExportsOrder,Te as default};
