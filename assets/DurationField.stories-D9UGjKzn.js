import{aa as _,r as m,c as q,Q as K,ag as k,ah as I,aj as V,an as O,b as o,ao as L,A as X}from"./iframe-Cj2ttLEu.js";import{a as Y,b as Z}from"./properties-Qw-O9fbT.js";import D from"./FSNumberField-4abkYlNP.js";import{_ as P}from"./FSBaseField-Dr0Q4XzG.js";import{_ as W}from"./FSSpan-DOE4Ga_2.js";import{F as j}from"./FSRow-BSlmTsCq.js";import{u as ee}from"./useRules-BLoUbczm.js";import{N as $}from"./rules-Cdk9DLJR.js";import{F as ne}from"./FSCol-DHHZv121.js";import{_ as b}from"./FSDivider-DWAN6bqU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-Dg_5M2MH.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./useColors-nOdo2XZ2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./FSIcon-BBsQHmYN.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./attrs-MHE5gvkP.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./transition-CN7hegjx.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const ae=_({name:"FSDurationField",components:{FSNumberField:D,FSBaseField:P,FSSpan:W,FSRow:j},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:n}){const{getMessages:p}=ee(),t=60*1e3,l=60*t,i=m(null),a=m(null),h=q(()=>{const r=[...e.rules];if(e.required&&r.push($.required()),e.minDuration!=null){const s=Math.floor(e.minDuration/l),d=Math.floor(e.minDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const s=Math.floor(e.maxDuration/l),d=Math.floor(e.maxDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c<=e.maxDuration||`Max. ${S}`)}return r}),Q=q(()=>e.messages??p(e.modelValue,h.value)),z=()=>{if(e.modelValue==null){i.value=null,a.value=null;return}i.value=Math.floor(e.modelValue/l),a.value=Math.floor(e.modelValue%l/t)},M=()=>{const r=i.value??0,s=a.value??0;n("update:modelValue",r*l+s*t)},G=r=>{i.value=r,M()},J=r=>{r=Math.min(59,Math.max(0,r??0)),a.value=r,M()};return K(()=>e.modelValue,()=>{const r=i.value??0,s=a.value??0;r*l+s*t!==(e.modelValue??0)&&z()},{immediate:!0}),{props:e,NumberRules:$,innerHours:i,innerMinutes:a,durationRules:h,messages:Q,onChangeHours:G,onChangeMinutes:J}}});function re(e,n,p,t,l,i){return O(),I(P,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:V(()=>[o(j,{wrap:!1,align:"center-left"},{default:V(()=>[o(D,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),o(W,null,{default:V(()=>[...n[0]||(n[0]=[L(":",-1)])]),_:1}),o(D,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const u=k(ae,[["render",re]]),oe=_({name:"DurationFieldVariations",setup(){const e=m(0),n=m(54e5),p=m(9e6),t=m(288e5);return{value1:e,value2:n,value3:p,value4:t}}});function te(e,n,p,t,l,i){return O(),I(ne,{gap:"20px"},{default:V(()=>[o(u,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a)},null,8,["modelValue"]),o(b),o(u,{required:!0,modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=a=>e.value2=a)},null,8,["modelValue"]),o(b),o(u,{disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value3=a)},null,8,["modelValue"]),o(b),o(u,{minDuration:36e5,maxDuration:36e6,modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=a=>e.value4=a)},null,8,["modelValue"])]),_:1})}const le=k(oe,[["render",te]]),ue=`<template>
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
}`,...(H=(y=f.parameters)==null?void 0:y.docs)==null?void 0:H.source}}};var N,U,B;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(B=(U=F.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};var R,w,T;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
}`,...(T=(w=g.parameters)==null?void 0:w.docs)==null?void 0:T.source}}};var E,A,x;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => h(DurationFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldVariationsSource } } }
}`,...(x=(A=v.parameters)==null?void 0:A.docs)==null?void 0:x.source}}};export{f as Default,F as Disabled,v as Variations,g as WithConstraints,rn as __namedExportsOrder,an as default};
