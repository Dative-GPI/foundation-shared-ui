import{aa as x,r as m,c as q,Q as K,af as k,ag as I,ai as V,am as O,b as o,an as L,A as X}from"./iframe-B8YepOro.js";import{a as Y,b as Z}from"./properties-Qw-O9fbT.js";import D from"./FSNumberField-XdZDe8GM.js";import{_ as P}from"./FSBaseField-C6KCvYAE.js";import{_ as W}from"./FSSpan-CziVWfZl.js";import{_ as Q}from"./FSRow-CiLrY2wG.js";import{u as ee}from"./useRules-BufYHsl4.js";import{N as $}from"./rules-DwLTMpdw.js";import{F as ne}from"./FSCol-BvyOe-yP.js";import{_ as b}from"./FSDivider-N4fsPtc5.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-BUn0FN5x.js";import"./FSButton-n08zyHoS.js";import"./FSRouterLink-DGi3i_jk.js";import"./FSText-Cn0lP3yO.js";import"./useColors-B6TlYfGH.js";import"./useBreakpoints-XKpBvjrG.js";import"./useSlots-CRV3_pPB.js";import"./FSIcon-DKZEoRu2.js";import"./css-BnW3eQ5r.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./FSCard-CLFG7mfo.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./index-D66PGx9_.js";import"./transition-ConSulZV.js";import"./VLabel-DfuMeJEv.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./anchor-Cbs8B6hd.js";import"./rounded-CmagqhO7.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DLTru_BU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-8DiCeQLw.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C4NBdiXF.js";import"./times-CqUFey1a.js";import"./useDateFormat-Bi66CRu_.js";import"./startOfDay-C4pDH4rb.js";const ae=x({name:"FSDurationField",components:{FSNumberField:D,FSBaseField:P,FSSpan:W,FSRow:Q},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:n}){const{getMessages:p}=ee(),t=60*1e3,l=60*t,i=m(null),a=m(null),h=q(()=>{const r=[...e.rules];if(e.required&&r.push($.required()),e.minDuration!=null){const s=Math.floor(e.minDuration/l),d=Math.floor(e.minDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c>=e.minDuration||`Min. ${S}`)}if(e.maxDuration!=null){const s=Math.floor(e.maxDuration/l),d=Math.floor(e.maxDuration%l/t),S=s>0?`${s}h${d.toString().padStart(2,"0")}`:`${d}min`;r.push(c=>c!=null&&c<=e.maxDuration||`Max. ${S}`)}return r}),j=q(()=>e.messages??p(e.modelValue,h.value)),z=()=>{if(e.modelValue==null){i.value=null,a.value=null;return}i.value=Math.floor(e.modelValue/l),a.value=Math.floor(e.modelValue%l/t)},M=()=>{const r=i.value??0,s=a.value??0;n("update:modelValue",r*l+s*t)},G=r=>{i.value=r,M()},J=r=>{r=Math.min(59,Math.max(0,r??0)),a.value=r,M()};return K(()=>e.modelValue,()=>{const r=i.value??0,s=a.value??0;r*l+s*t!==(e.modelValue??0)&&z()},{immediate:!0}),{props:e,NumberRules:$,innerHours:i,innerMinutes:a,durationRules:h,messages:j,onChangeHours:G,onChangeMinutes:J}}});function re(e,n,p,t,l,i){return O(),I(P,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:V(()=>[o(Q,{wrap:!1,align:"center-left"},{default:V(()=>[o(D,{suffix:"h",hideHeader:!0,modelValue:e.innerHours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":e.onChangeHours},null,8,["modelValue","disabled","rules","onUpdate:modelValue"]),o(W,null,{default:V(()=>[...n[0]||(n[0]=[L(":",-1)])]),_:1}),o(D,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.innerMinutes,"onUpdate:modelValue":e.onChangeMinutes},null,8,["disabled","rules","modelValue","onUpdate:modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const u=k(ae,[["render",re]]),oe=x({name:"DurationFieldVariations",setup(){const e=m(0),n=m(54e5),p=m(9e6),t=m(288e5);return{value1:e,value2:n,value3:p,value4:t}}});function te(e,n,p,t,l,i){return O(),I(ne,{gap:"20px"},{default:V(()=>[o(u,{modelValue:e.value1,"onUpdate:modelValue":n[0]||(n[0]=a=>e.value1=a)},null,8,["modelValue"]),o(b),o(u,{required:!0,modelValue:e.value2,"onUpdate:modelValue":n[1]||(n[1]=a=>e.value2=a)},null,8,["modelValue"]),o(b),o(u,{disabled:!0,modelValue:e.value3,"onUpdate:modelValue":n[2]||(n[2]=a=>e.value3=a)},null,8,["modelValue"]),o(b),o(u,{minDuration:36e5,maxDuration:36e6,modelValue:e.value4,"onUpdate:modelValue":n[3]||(n[3]=a=>e.value4=a)},null,8,["modelValue"])]),_:1})}const le=k(oe,[["render",te]]),ue=`<template>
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
