import{ai as B,c as h,an as $,ao as x,aq as d,au as R,b as o,av as K,r as f,aw as Z,B as Y,s as ee}from"./iframe-BNPwdpDM.js";import{a as ae,b as ne}from"./properties-BMq2UD_t.js";import g from"./FSNumberField-BdqKLxjP.js";import{_ as j}from"./FSBaseField-CB9ixHq7.js";import{_ as z}from"./FSSpan-BkweY3rZ.js";import{_ as G}from"./FSRow-C7DTK866.js";import{u as te}from"./useRules-BaEZxeq_.js";import{u as re}from"./useCompositeValue-BpNlCX2W.js";import{N as q}from"./rules-fMR5rpGC.js";import{F as Q}from"./FSCol-XFdQJ_Q2.js";import{_ as w}from"./FSDivider-pf6DmaZj.js";import{_ as oe}from"./FSButton-If7Tyrs8.js";import{_ as le}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-DppCt1gR.js";import"./useBreakpoints-eb6EQl02.js";import"./useColors-E_Q6oA-h.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./index-u4cVXQkS.js";import"./transition-cS2hT4Jz.js";import"./VLabel-BN-VgCSR.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./density-DodmD8N_.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./intersectionObserver-DbuePb3W.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./props-CkbQL5BV.js";import"./css-Cp3D1Kes.js";import"./FSRouterLink-CAS2BZex.js";import"./FSIcon-jVq2Stqv.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./useDateFormat-BXyvkYEW.js";import"./startOfDay-C4pDH4rb.js";const ie=B({name:"FSDurationField",components:{FSNumberField:g,FSBaseField:j,FSSpan:z,FSRow:G},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},maxDuration:{type:Number,required:!1,default:null},minDuration:{type:Number,required:!1,default:null},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},messages:{type:Array,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{getMessages:i}=te(),t=60*1e3,u=60*t,{actualParts:V,update:r}=re({modelValue:()=>e.modelValue,fromValue:n=>n==null?{hours:null,minutes:null}:{hours:Math.floor(n/u),minutes:Math.floor(n%u/t)},toValue:n=>n.hours==null&&n.minutes==null?null:(n.hours??0)*u+(n.minutes??0)*t,emit:n=>a("update:modelValue",n)}),M=h(()=>{const n=[...e.rules];if(e.required&&n.push(q.required()),e.minDuration!=null){const m=Math.floor(e.minDuration/u),p=Math.floor(e.minDuration%u/t),y=m>0?`${m}h${p.toString().padStart(2,"0")}`:`${p}min`;n.push(c=>c!=null&&c>=e.minDuration||`Min. ${y}`)}if(e.maxDuration!=null){const m=Math.floor(e.maxDuration/u),p=Math.floor(e.maxDuration%u/t),y=m>0?`${m}h${p.toString().padStart(2,"0")}`:`${p}min`;n.push(c=>c!=null&&c<=e.maxDuration||`Max. ${y}`)}return n}),X=h(()=>e.messages??i(e.modelValue,M.value));return{props:e,NumberRules:q,actualParts:V,durationRules:M,messages:X,clampMinutes:n=>n==null?null:Math.min(59,Math.max(0,n)),update:r}}});function ue(e,a,i,t,u,V){return R(),x(j,{description:e.props.description,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,label:e.props.label,messages:e.messages},{default:d(()=>[o(G,{wrap:!1,align:"center-left"},{default:d(()=>[o(g,{suffix:"h",hideHeader:!0,modelValue:e.actualParts.hours,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],"onUpdate:modelValue":a[0]||(a[0]=r=>e.update({hours:r}))},null,8,["modelValue","disabled","rules"]),o(z,null,{default:d(()=>[...a[2]||(a[2]=[K(":",-1)])]),_:1}),o(g,{suffix:"min",hideHeader:!0,disabled:e.props.disabled,rules:[()=>e.messages.length===0||""],modelValue:e.actualParts.minutes,"onUpdate:modelValue":a[1]||(a[1]=r=>e.update({minutes:e.clampMinutes(r)}))},null,8,["disabled","rules","modelValue"])]),_:1})]),_:1},8,["description","hideHeader","required","disabled","label","messages"])}const l=$(ie,[["render",ue]]),se=B({name:"DurationFieldVariations",setup(){const e=f(0),a=f(54e5),i=f(9e6),t=f(288e5);return{value1:e,value2:a,value3:i,value4:t}}});function de(e,a,i,t,u,V){return R(),x(Q,{gap:"20px"},{default:d(()=>[o(l,{modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=r=>e.value1=r)},null,8,["modelValue"]),o(w),o(l,{required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=r=>e.value2=r)},null,8,["modelValue"]),o(w),o(l,{disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=r=>e.value3=r)},null,8,["modelValue"]),o(w),o(l,{minDuration:36e5,maxDuration:36e6,modelValue:e.value4,"onUpdate:modelValue":a[3]||(a[3]=r=>e.value4=r)},null,8,["modelValue"])]),_:1})}const me=$(se,[["render",de]]),pe=`<template>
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
`,ce=B({name:"DurationFieldEmptiedPart",setup(){const e=f(9e6),a=h(()=>JSON.stringify(e.value));return{duration:e,valueLabel:a,onReset:()=>{e.value=null}}}});function fe(e,a,i,t,u,V){return R(),x(Q,null,{default:d(()=>[o(l,{label:e.$tr("ui.examples.duration","Duration"),modelValue:e.duration,"onUpdate:modelValue":a[0]||(a[0]=r=>e.duration=r)},null,8,["label","modelValue"]),o(le,null,{default:d(()=>[K(Z(e.$tr("ui.examples.value","Value: {0}",e.valueLabel)),1)]),_:1}),o(oe,{label:e.$tr("ui.examples.reset","Reset"),onClick:e.onReset},null,8,["label","onClick"])]),_:1})}const Ve=$(ce,[["render",fe]]),Fe=`<template>
  <FSCol>
    <FSDurationField
      :label="$tr('ui.examples.duration', 'Duration')"
      v-model="duration"
    />
    <FSText>
      {{ $tr("ui.examples.value", "Value: {0}", valueLabel) }}
    </FSText>
    <FSButton
      :label="$tr('ui.examples.reset', 'Reset')"
      @click="onReset"
    />
  </FSCol>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from "vue";

// Champ composé dont les parties s'additionnent : des heures vidées comptent pour 0, les deux parties vidées donnent
// \`null\` ; « Reset » (\`null\` venu du parent) vide tout le champ.
export default defineComponent({
  name: "DurationFieldEmptiedPart",
  setup() {
    const duration = ref<number | null>((2 * 60 + 30) * 60 * 1000);

    const valueLabel = computed((): string => JSON.stringify(duration.value));

    const onReset = (): void => {
      duration.value = null;
    };

    return {
      duration,
      valueLabel,
      onReset
    };
  }
});
<\/script>
`;ee();const{expect:s}=__STORYBOOK_MODULE_TEST__,Fa={title:"Shared/Components/Input fields/DurationField",component:l,tags:["autodocs"],argTypes:{...ne([g],l),...ae(l)}},F={args:{modelValue:54e5},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},v={args:{modelValue:9e6,disabled:!0},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},b={args:{modelValue:72e5,minDuration:36e5,maxDuration:288e5,label:"Duration (between 1h and 8h)"},render:e=>({components:{FSDurationField:l},setup(){return{args:e}},template:`
      <FSDurationField
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},D={render:()=>Y(me),parameters:{controls:{disable:!0},docs:{source:{code:pe}}}},S={render:()=>Y(Ve),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}},play:async({canvas:e,userEvent:a})=>{const i=await e.findByDisplayValue("2"),t=e.getByDisplayValue("30");await a.clear(i),await s(await e.findByText("Value: 1800000")).toBeVisible(),await a.clear(t),await s(await e.findByText("Value: null")).toBeVisible(),await s(i).toHaveValue(""),await s(t).toHaveValue(""),await a.type(t,"15"),await s(await e.findByText("Value: 900000")).toBeVisible(),await a.click(e.getByRole("button",{name:"Reset"})),await s(await e.findByText("Value: null")).toBeVisible(),await s(t).toHaveValue("")}},va=["Default","Disabled","WithConstraints","Variations","EmptiedPart"];var C,T,E;F.parameters={...F.parameters,docs:{...(C=F.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(E=(T=F.parameters)==null?void 0:T.docs)==null?void 0:E.source}}};var H,P,N;v.parameters={...v.parameters,docs:{...(H=v.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(N=(P=v.parameters)==null?void 0:P.docs)==null?void 0:N.source}}};var _,U,O;b.parameters={...b.parameters,docs:{...(_=b.parameters)==null?void 0:_.docs,source:{originalSource:`{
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
}`,...(O=(U=b.parameters)==null?void 0:U.docs)==null?void 0:O.source}}};var k,L,A;D.parameters={...D.parameters,docs:{...(k=D.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(DurationFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldVariationsSource } } }
}`,...(A=(L=D.parameters)==null?void 0:L.docs)==null?void 0:A.source}}};var I,J,W;S.parameters={...S.parameters,docs:{...(I=S.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(DurationFieldEmptiedPart),
  parameters: { controls: { disable: true }, docs: { source: { code: DurationFieldEmptiedPartSource } } },
  play: async ({ canvas, userEvent }) => {
    const hours = await canvas.findByDisplayValue("2");
    const minutes = canvas.getByDisplayValue("30");
    await userEvent.clear(hours);
    await expect(await canvas.findByText("Value: 1800000")).toBeVisible();
    await userEvent.clear(minutes);
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(hours).toHaveValue("");
    await expect(minutes).toHaveValue("");
    await userEvent.type(minutes, "15");
    await expect(await canvas.findByText("Value: 900000")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await expect(await canvas.findByText("Value: null")).toBeVisible();
    await expect(minutes).toHaveValue("");
  }
}`,...(W=(J=S.parameters)==null?void 0:J.docs)==null?void 0:W.source}}};export{F as Default,v as Disabled,S as EmptiedPart,D as Variations,b as WithConstraints,va as __namedExportsOrder,Fa as default};
