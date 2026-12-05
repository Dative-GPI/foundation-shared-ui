import{ag as k,r as m,c as q,Q as K,ah as x,ai as I,ak as V,ao as O,b as o,ap as L,A as X}from"./iframe-CTGJ999y.js";import{a as Y,b as Z}from"./properties-Bh9z9y1n.js";import{_ as D}from"./FSNumberField-BUy21iI5.js";import{_ as P}from"./FSBaseField-BiDNsAMQ.js";import{_ as W}from"./FSSpan-DjgYHPTN.js";import{_ as Q}from"./FSRow-CLxBRoty.js";import{u as ee}from"./useRules-CErDn-1w.js";import{N as $}from"./rules-C9HHJbyX.js";import{F as ae}from"./FSCol-CyzNIZtc.js";import{_ as b}from"./FSDivider-BTo-OxiR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-seKhnypE.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./useColors-DMbWQhWE.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSIcon-DBs46x4g.js";import"./css-IlWIxs4w.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-BI76OI2z.js";import"./transition-tS_9Udhu.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./props-CkbQL5BV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BrMuWCC_.js";import"./times-CqUFey1a.js";import"./useDateFormat-BI5kR4Zi.js";import"./startOfDay-C4pDH4rb.js";const ne=k({name:"FSDurationField",components:{FSNumberField:D,FSBaseField:P,FSSpan:W,FSRow:Q},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{getMessages:p}=ee(),t=60*1e3,l=60*t,i=m(null),n=m(null),h=q(()=>{const r=[...e.rules];if(e.required&&r.push($.required()),e.minDuration!=null){const s=Math.floor(e.minDuration/l),d=Math.floor(e.minDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const s=Math.floor(e.maxDuration/l),d=Math.floor(e.maxDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c<=e.maxDuration||`Max. ${S}`)}return r}),j=q(()=>e.messages??p(e.modelValue,h.value)),z=()=>{if(e.modelValue==null){i.value=null,n.value=null;return}i.value=Math.floor(e.modelValue/l),n.value=Math.floor(e.modelValue%l/t)},M=()=>{const r=i.value??0,s=n.value??0;a("update:modelValue",r*l+s*t)},G=r=>{i.value=r,M()},J=r=>{r=Math.min(59,Math.max(0,r??0)),n.value=r,M()};return K(()=>e.modelValue,()=>{const r=i.value??0,s=n.value??0;r*l+s*t!==(e.modelValue??0)&&z()},{immediate:!0}),{props:e,NumberRules:$,actualHours:i,actualMinutes:n,durationRules:h,messages:j,onChangeHours:G,onChangeMinutes:J}}});function re(e,a,p,t,l,i){return O(),I(P,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:V(()=>[o(Q,{wrap:!1,align:"center-left"},{default:V(()=>[o(D,{suffix:"h",hideHeader:!0,modelValue:e.actualHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),o(W,null,{default:V(()=>[...a[0]||(a[0]=[L(":",-1)])]),_:1}),o(D,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.actualMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const u=x(ne,[["render",re]]),oe=k({name:"DurationFieldVariations",setup(){const e=m(0),a=m(54e5),p=m(9e6),t=m(288e5);return{value1:e,value2:a,value3:p,value4:t}}});function te(e,a,p,t,l,i){return O(),I(ae,{gap:"20px"},{default:V(()=>[o(u,{modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=n=>e.value1=n)},null,8,["modelValue"]),o(b),o(u,{required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=n=>e.value2=n)},null,8,["modelValue"]),o(b),o(u,{disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=n=>e.value3=n)},null,8,["modelValue"]),o(b),o(u,{minDuration:36e5,maxDuration:36e6,modelValue:e.value4,"onUpdate:modelValue":a[3]||(a[3]=n=>e.value4=n)},null,8,["modelValue"])]),_:1})}const le=x(oe,[["render",te]]),ue=`<template>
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
`,ra={title:"Shared/Components/Input fields/DurationField",component:u,tags:["autodocs"],argTypes:{...Z([D],u),...Y(u)}},f={args:{modelValue:54e5},render:e=>({components:{FSDurationField:u},setup(){return{args:e}},template:`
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
    `})},v={render:()=>X(le),parameters:{controls:{disable:!0},docs:{source:{code:ue}}}},oa=["Default","Disabled","WithConstraints","Variations"];var C,y,H;f.parameters={...f.parameters,docs:{...(C=f.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(R=(U=F.parameters)==null?void 0:U.docs)==null?void 0:R.source}}};var w,B,_;g.parameters={...g.parameters,docs:{...(w=g.parameters)==null?void 0:w.docs,source:{originalSource:`{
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
}`,...(_=(B=g.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var T,E,A;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(DurationFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldVariationsSource } } }
}`,...(A=(E=v.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};export{f as Default,F as Disabled,v as Variations,g as WithConstraints,oa as __namedExportsOrder,ra as default};
