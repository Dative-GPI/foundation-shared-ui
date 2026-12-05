import{ac as k,r as m,c as q,Q as K,ah as x,ai as I,ak as V,ao as O,b as o,ap as L,A as X}from"./iframe-ExwPJFd7.js";import{a as Y,b as Z}from"./properties-Qw-O9fbT.js";import D from"./FSNumberField-UKTROSa1.js";import{_ as P}from"./FSBaseField-CVvc-bdr.js";import{_ as W}from"./FSSpan-DbrC5Ip0.js";import{_ as Q}from"./FSRow-BDUIMMGj.js";import{u as ee}from"./useRules-C2TFlXxS.js";import{N as $}from"./rules-BlgYJ94M.js";import{F as ne}from"./FSCol-OvhJ4lbn.js";import{_ as b}from"./FSDivider-DjtfVboC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-YHYXlvvx.js";import"./FSButton-CrfX37jn.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSText-XDVhCmI3.js";import"./useColors-Chewymdx.js";import"./useBreakpoints-Doc62VyH.js";import"./useSlots-fL82tTrx.js";import"./FSIcon-DO5Y-l8O.js";import"./css-B2WhetwD.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./FSCard-Bl0ku44n.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./index-2AM6l_Cl.js";import"./transition-1lzuOnyA.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DF7WFymb.js";import"./times-CqUFey1a.js";import"./useDateFormat-D4EsCDs-.js";import"./startOfDay-C4pDH4rb.js";const ae=k({name:"FSDurationField",components:{FSNumberField:D,FSBaseField:P,FSSpan:W,FSRow:Q},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:n}){const{getMessages:p}=ee(),t=60*1e3,l=60*t,i=m(null),a=m(null),h=q(()=>{const r=[...e.rules];if(e.required&&r.push($.required()),e.minDuration!=null){const s=Math.floor(e.minDuration/l),d=Math.floor(e.minDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const s=Math.floor(e.maxDuration/l),d=Math.floor(e.maxDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c<=e.maxDuration||`Max. ${S}`)}return r}),j=q(()=>e.messages??p(e.modelValue,h.value)),z=()=>{if(e.modelValue==null){i.value=null,a.value=null;return}i.value=Math.floor(e.modelValue/l),a.value=Math.floor(e.modelValue%l/t)},M=()=>{const r=i.value??0,s=a.value??0;n("update:modelValue",r*l+s*t)},G=r=>{i.value=r,M()},J=r=>{r=Math.min(59,Math.max(0,r??0)),a.value=r,M()};return K(()=>e.modelValue,()=>{const r=i.value??0,s=a.value??0;r*l+s*t!==(e.modelValue??0)&&z()},{immediate:!0}),{props:e,NumberRules:$,innerHours:i,innerMinutes:a,durationRules:h,messages:j,onChangeHours:G,onChangeMinutes:J}}});function re(e,n,p,t,l,i){return O(),I(P,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:V(()=>[o(Q,{wrap:!1,align:"center-left"},{default:V(()=>[o(D,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),o(W,null,{default:V(()=>[...n[0]||(n[0]=[L(":",-1)])]),_:1}),o(D,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const u=x(ae,[["render",re]]),oe=k({name:"DurationFieldVariations",setup(){const e=m(0),n=m(54e5),p=m(9e6),t=m(288e5);return{value1:e,value2:n,value3:p,value4:t}}});function te(e,n,p,t,l,i){return O(),I(ne,{gap:"20px"},{default:V(()=>[o(u,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a)},null,8,["modelValue"]),o(b),o(u,{required:!0,modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=a=>e.value2=a)},null,8,["modelValue"]),o(b),o(u,{disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value3=a)},null,8,["modelValue"]),o(b),o(u,{minDuration:36e5,maxDuration:36e6,modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=a=>e.value4=a)},null,8,["modelValue"])]),_:1})}const le=x(oe,[["render",te]]),ue=`<template>
  <FSCol
    gap="20px"
  >
    <FSDurationField
      v-model="value1"
    />
    <FSDivider />
    <FSDurationField
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSDurationField
      :disabled="true"
      v-model="value3"
    />
    <FSDivider />
    <FSDurationField
      :minDuration="3600000"
      :maxDuration="36000000"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DurationFieldVariations",
  setup() {
    const value1 = ref(0);
    const value2 = ref(5400000);
    const value3 = ref(9000000);
    const value4 = ref(28800000);

    return {
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,an={title:"Shared/Components/Input fields/DurationField",component:u,tags:["autodocs"],argTypes:{...Z([D],u),...Y(u)}},f={args:{modelValue:54e5},render:e=>({components:{FSDurationField:u},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},F={args:{modelValue:9e6,disabled:!0},render:e=>({components:{FSDurationField:u},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},g={args:{modelValue:72e5,minDuration:36e5,maxDuration:288e5,label:"Duration (between 1h and 8h)"},render:e=>({components:{FSDurationField:u},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},v={render:()=>X(le),parameters:{controls:{disable:!0},docs:{source:{code:ue}}}},rn=["Default","Disabled","WithConstraints","Variations"];var C,y,H;f.parameters={...f.parameters,docs:{...(C=f.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    modelValue: 5400000
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(H=(y=f.parameters)==null?void 0:y.docs)==null?void 0:H.source}}};var N,U,R;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    modelValue: 9000000,
    disabled: true
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(R=(U=F.parameters)==null?void 0:U.docs)==null?void 0:R.source}}};var w,B,T;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    modelValue: 7200000,
    minDuration: 3600000,
    maxDuration: 28800000,
    label: "Duration (between 1h and 8h)"
  },
  render: (args) => ({
    components: { FSDurationField },
    setup() {
      return { args };
    },
    template: \`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(T=(B=g.parameters)==null?void 0:B.docs)==null?void 0:T.source}}};var _,E,A;v.parameters={...v.parameters,docs:{...(_=v.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => h(DurationFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldVariationsSource } } }
}`,...(A=(E=v.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};export{f as Default,F as Disabled,v as Variations,g as WithConstraints,rn as __namedExportsOrder,an as default};
