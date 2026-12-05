import{ac as D,S as K,c as M,ah as I,ai as u,m as C,M as W,aj as X,ak as n,ao as i,b as s,ap as c,aq as f,an as d,r as h,am as V,F as T,aw as R,A as x}from"./iframe-ExwPJFd7.js";import{F as z}from"./FSSelectField-DZvqv2JA.js";import{_ as P}from"./FSIcon-DO5Y-l8O.js";import{_ as k}from"./FSSpan-DbrC5Ip0.js";import{_ as N}from"./FSRow-BDUIMMGj.js";import{M as l,u as Y}from"./useMagicFieldProvider-DlfB16uk.js";import{u as Z}from"./useDateFormat-D4EsCDs-.js";import{c as ee,g as le}from"./time-DF7WFymb.js";import{F as G}from"./FSCol-OvhJ4lbn.js";import{_ as $}from"./FSDivider-DjtfVboC.js";import{_ as ae}from"./FSText-XDVhCmI3.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./useColors-Chewymdx.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./VProgressCircular-B7p8wHzs.js";import"./color-BTrFAm3n.js";import"./intersectionObserver-CkC2d8G6.js";import"./size-Cb5ANOj1.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./anchor-BoHI9Jfw.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./transition-1lzuOnyA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./VDefaultsProvider-FPpERqd3.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./attrs-MHE5gvkP.js";import"./useSlots-fL82tTrx.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VIcon-CxQ2aFm1.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./FSBaseField-CVvc-bdr.js";import"./FSTextField-YHYXlvvx.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./rounded-DnMIT-T1.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const te=D({name:"FSMagicField",components:{FSSelectField:z,FSIcon:P,FSSpan:k,FSRow:N},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})}},emits:["update:modelValue"],setup(e,{emit:r}){const{epochToShortTimeFormat:F}=Z(),{$tr:p}=K(),{get:b}=Y(),y=M(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||o(t.value)}))),a=M(()=>{if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}}),o=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?p("magic-field.true","True"):p("magic-field.false","False");case l.DateTimeField:return F(parseFloat(t));case l.TimeField:return le(parseFloat(t));case l.TimeStepField:return ee(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},m=t=>{switch(t==null&&r("update:modelValue",null),e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:r("update:modelValue",t.toString());break;case l.TimeStepField:case l.PlotPerField:r("update:modelValue",JSON.stringify(t));break;default:r("update:modelValue",t);break}},H=M(()=>{switch(e.type){case l.PlotPerField:return{showSelector:e.meta.showSelector??!0};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:a,bindedProps:H,items:y,inputToValue:m,get:b}}});function ie(e,r,F,p,b,y){return e.props.useOnlyAllowedValues?(i(),u(z,C({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),X({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:n(({item:a})=>[s(N,{align:"center-center",wrap:!1},{default:n(()=>[a.raw.value?(i(),u(P,{key:0},{default:n(()=>[c(f(a.raw.value),1)]),_:2},1024)):d("",!0),a.raw.value!==a.raw.label?(i(),u(k,{key:1},{default:n(()=>[c(f(a.raw.label),1)]),_:2},1024)):d("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:n(({item:a})=>[s(N,{align:"center-center",wrap:!1},{default:n(()=>[a.raw.value?(i(),u(P,{key:0},{default:n(()=>[c(f(a.raw.value),1)]),_:2},1024)):d("",!0),a.raw.value!==a.raw.label?(i(),u(k,{key:1},{default:n(()=>[c(f(a.raw.label),1)]),_:2},1024)):d("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(i(),u(W(e.get(e.props.type)),C({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const w=I(te,[["render",ie]]),_=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],re=D({name:"MagicFieldVariations",setup(){const e=h(_.map(()=>null)),r=h(null);return{fields:_,MagicFieldType:l,plotPerValue:r,values:e}}});function oe(e,r,F,p,b,y){return i(),u(G,null,{default:n(()=>[(i(!0),V(T,null,R(e.fields,(a,o)=>(i(),V(T,{key:a.type},[o>0?(i(),u($,{key:0})):d("",!0),s(w,{label:a.label,type:a.type,modelValue:e.values[o],"onUpdate:modelValue":m=>e.values[o]=m},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[o]!=null?(i(),u(ae,{key:1},{default:n(()=>[c(f(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[o])),1)]),_:2},1024)):d("",!0)],64))),128)),s($),s(w,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const ne=I(re,[["render",oe]]),ue=`<template>
  <FSCol>
    <template
      v-for="(field, index) in fields"
      :key="field.type"
    >
      <FSDivider
        v-if="index > 0"
      />
      <FSMagicField
        :label="field.label"
        :type="field.type"
        v-model="values[index]"
      />
      <FSText
        v-if="values[index] != null"
      >
        {{ $tr("ui.examples.stored-value", "Stored value: {0}", values[index]) }}
      </FSText>
    </template>
    <FSDivider />
    <FSMagicField
      :label="$tr('ui.examples.plot-per-field-without-selector', 'Plot per field without selector')"
      :type="MagicFieldType.PlotPerField"
      :meta="{ showSelector: false }"
      v-model="plotPerValue"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { MagicFieldType } from "@dative-gpi/foundation-shared-domain/enums";

const fields = [
  { type: MagicFieldType.NumberField, label: "Number field" },
  { type: MagicFieldType.Switch, label: "Switch" },
  { type: MagicFieldType.TextField, label: "Text field" },
  { type: MagicFieldType.DateTimeField, label: "Date time field" },
  { type: MagicFieldType.IconField, label: "Icon field" },
  { type: MagicFieldType.TimeField, label: "Time field" },
  { type: MagicFieldType.TimeStepField, label: "Time step field" },
  { type: MagicFieldType.PlotPerField, label: "Plot per field" }
];

export default defineComponent({
  name: "MagicFieldVariations",
  setup() {
    const values = ref<(string | null)[]>(fields.map(() => null));
    const plotPerValue = ref<string | null>(null);

    return {
      fields,
      MagicFieldType,
      plotPerValue,
      values
    };
  }
});
<\/script>
`,A=[{type:l.NumberField,label:"Number field",allowedValues:[{value:"1",label:"One"},{value:"2",label:"Two"},{value:"3",label:""}]},{type:l.Switch,label:"Switch",allowedValues:[{value:"false",label:"I don't think so"},{value:"true",label:""}]},{type:l.TextField,label:"Text field",allowedValues:[{value:"value a",label:"Label A"},{value:"value b",label:"Label B"},{value:"value c",label:""}]},{type:l.DateTimeField,label:"Date time field",allowedValues:[{value:"1704067200000",label:"First of January 2024"},{value:"567993600000",label:"A long time ago"},{value:"1735689600000",label:""}]},{type:l.IconField,label:"Icon field",allowedValues:[{value:"mdi-account",label:"Account icon"},{value:"mdi-account-circle",label:""}]},{type:l.TimeField,label:"Time field",allowedValues:[{value:"900",label:"Quarter hour"},{value:"1800",label:""},{value:"7200",label:""}]}],de=D({name:"MagicFieldSelects",setup(){const e=h(A.map(()=>null));return{fields:A,values:e}}});function se(e,r,F,p,b,y){return i(),u(G,null,{default:n(()=>[(i(!0),V(T,null,R(e.fields,(a,o)=>(i(),V(T,{key:a.type},[o>0?(i(),u($,{key:0})):d("",!0),s(w,{label:a.label,type:a.type,useOnlyAllowedValues:!0,allowedValues:a.allowedValues,modelValue:e.values[o],"onUpdate:modelValue":m=>e.values[o]=m},null,8,["label","type","allowedValues","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const pe=I(de,[["render",se]]),me=`<template>
  <FSCol>
    <template
      v-for="(field, index) in fields"
      :key="field.type"
    >
      <FSDivider
        v-if="index > 0"
      />
      <FSMagicField
        :label="field.label"
        :type="field.type"
        :useOnlyAllowedValues="true"
        :allowedValues="field.allowedValues"
        v-model="values[index]"
      />
    </template>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { MagicFieldType } from "@dative-gpi/foundation-shared-domain/enums";

// Values are stored as strings, like DashboardVariableValue.value; an empty label falls back to the formatted value.
const fields = [{
  type: MagicFieldType.NumberField,
  label: "Number field",
  allowedValues: [
    { value: "1", label: "One" },
    { value: "2", label: "Two" },
    { value: "3", label: "" }
  ]
}, {
  type: MagicFieldType.Switch,
  label: "Switch",
  allowedValues: [
    { value: "false", label: "I don't think so" },
    { value: "true", label: "" }
  ]
}, {
  type: MagicFieldType.TextField,
  label: "Text field",
  allowedValues: [
    { value: "value a", label: "Label A" },
    { value: "value b", label: "Label B" },
    { value: "value c", label: "" }
  ]
}, {
  type: MagicFieldType.DateTimeField,
  label: "Date time field",
  allowedValues: [
    { value: "1704067200000", label: "First of January 2024" },
    { value: "567993600000", label: "A long time ago" },
    { value: "1735689600000", label: "" }
  ]
}, {
  type: MagicFieldType.IconField,
  label: "Icon field",
  allowedValues: [
    { value: "mdi-account", label: "Account icon" },
    { value: "mdi-account-circle", label: "" }
  ]
}, {
  type: MagicFieldType.TimeField,
  label: "Time field",
  allowedValues: [
    { value: "900", label: "Quarter hour" },
    { value: "1800", label: "" },
    { value: "7200", label: "" }
  ]
}];

export default defineComponent({
  name: "MagicFieldSelects",
  setup() {
    const values = ref<(string | null)[]>(fields.map(() => null));

    return {
      fields,
      values
    };
  }
});
<\/script>
`,Al={title:"Core/Components/Input fields/MagicField",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},v={args:{label:"Number field",type:l.NumberField}},g={render:()=>x(ne),parameters:{controls:{disable:!0},docs:{source:{code:ue}}}},S={render:()=>x(pe),parameters:{controls:{disable:!0},docs:{source:{code:me}}}},Ol=["Default","Variations","Selects"];var O,U,B;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(B=(U=v.parameters)==null?void 0:U.docs)==null?void 0:B.source}}};var q,J,L;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => h(MagicFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldVariationsSource } } }
}`,...(L=(J=g.parameters)==null?void 0:J.docs)==null?void 0:L.source}}};var j,E,Q;S.parameters={...S.parameters,docs:{...(j=S.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(MagicFieldSelects),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldSelectsSource } } }
}`,...(Q=(E=S.parameters)==null?void 0:E.docs)==null?void 0:Q.source}}};export{v as Default,S as Selects,g as Variations,Ol as __namedExportsOrder,Al as default};
