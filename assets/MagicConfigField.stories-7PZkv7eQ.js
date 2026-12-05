import{aa as P,c as b,af as k,ag as m,ai as d,am as o,M as U,al as $,b as n,r as h,ak as y,F as T,au as B,A as O}from"./iframe-D66aMssq.js";import{_ as I}from"./FSButtonRemoveIcon-1KcS-66P.js";import{_ as w}from"./FSButtonAddIcon-DjRNp_rD.js";import{F as q}from"./FSTranslateField-yglVzfS0.js";import{_ as p}from"./FSRow-lMkV5MGu.js";import{M as l,u as A}from"./useMagicFieldProvider-dtot6G3m.js";import{A as J,a as E,b as G,I as L,D as _,T as j,N as z}from"./rules-Csss6XH9.js";import{P as H}from"./charts-CcTvxvUc.js";import{F as K}from"./FSCol-ZQsvlvlu.js";import{_ as Q}from"./FSDivider-DiXOndBM.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-BqXFFlkY.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSText-DuJMK2v2.js";import"./useColors-CBh8UXXb.js";import"./useBreakpoints-DA4C5BU1.js";import"./useSlots-DYTPHP8z.js";import"./FSSpan-5ne5ewzW.js";import"./FSIcon-BOKikhNu.js";import"./css-CSYD2b8o.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./attrs-MHE5gvkP.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSDialog-5UFMsj-Q.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./transition-lGG7H3s-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./FSTextField-DKepci-n.js";import"./FSBaseField-Db74vm8i.js";import"./useRules-DNolPdez.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-BWRjBuYh.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./density-Dpw5K7Y6.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./rounded-C1bO1qni.js";import"./index-B3D3jRU_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BzVpobQm.js";import"./times-CqUFey1a.js";import"./useDateFormat-BxK8G8Bb.js";import"./startOfDay-C4pDH4rb.js";const W=P({name:"FSMagicConfigField",components:{FSButtonRemoveIcon:I,FSTranslateField:q,FSButtonAddIcon:w,FSRow:p},props:{type:{type:Number,required:!1,default:l.TextField},labelDefault:{type:String,required:!1,default:null},modelValue:{type:String,required:!1,default:null},translations:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:remove","click:add","update:modelValue","update:labelDefault","update:translations"],setup(e,{emit:a}){const{get:c}=A(),f=b(()=>{switch(e.type){case l.NumberField:return[z.required()];case l.TextField:return[j.required()];case l.DateTimeField:return[_.required()];case l.IconField:return[L.required()];case l.TimeField:return[G.required()];case l.TimeStepField:return[E.required()];case l.PlotPerField:return[J.required()]}return[]}),g=b(()=>{if(!e.modelValue)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}});return{props:e,MagicFieldType:l,valueToInput:g,rules:f,inputToValue:t=>{switch(t||a("update:modelValue",null),e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:a("update:modelValue",t.toString());break;case l.TimeStepField:a("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:a("update:modelValue",JSON.stringify(t));break;default:a("update:modelValue",t);break}},get:c}}});function X(e,a,c,f,g,F){return o(),m(p,{class:"fs-magic-config-field"},{default:d(()=>[e.props.type?(o(),m(U(e.get(e.props.type)),{key:0,class:"fs-magic-config-field-value",label:e.$tr("ui.common.value","Value"),disabled:e.props.disabled,required:!0,rules:e.rules,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},null,8,["label","disabled","rules","modelValue","onUpdate:modelValue"])):$("",!0),n(p,{gap:"24px"},{default:d(()=>[n(q,{label:e.$tr("entity.common.label","Label"),disabled:e.props.disabled,modelValue:e.props.labelDefault,translations:e.props.translations,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:labelDefault",t)),"onUpdate:translations":a[1]||(a[1]=t=>e.$emit("update:translations",t))},null,8,["label","disabled","modelValue","translations"]),n(p,{class:"fs-magic-config-field-actions",width:"hug",wrap:!1},{default:d(()=>[n(I,{onClick:a[2]||(a[2]=t=>e.$emit("click:remove"))}),n(w,{onClick:a[3]||(a[3]=t=>e.$emit("click:add"))})]),_:1})]),_:1})]),_:1})}const R=k(W,[["render",X]]),v=[{type:l.NumberField,label:"Number field",value:null},{type:l.Switch,label:"Switch",value:null},{type:l.TextField,label:"Text field",value:null},{type:l.DateTimeField,label:"Date time field",value:null},{type:l.IconField,label:"Icon field",value:null},{type:l.TimeField,label:"Time field",value:null},{type:l.TimeStepField,label:"Time step field",value:null},{type:l.PlotPerField,label:"Plot per field",value:JSON.stringify({plotPer:H.Group,groupingId:null})}],Y=P({name:"MagicConfigFieldVariations",setup(){return{configs:h(v.map(a=>({labelDefault:a.label,translations:[],value:a.value}))),fields:v}}});function Z(e,a,c,f,g,F){return o(),m(K,null,{default:d(()=>[(o(!0),y(T,null,B(e.fields,(t,i)=>(o(),y(T,{key:t.type},[i>0?(o(),m(Q,{key:0})):$("",!0),n(R,{label:t.label,type:t.type,translations:e.configs[i].translations,"onUpdate:translations":r=>e.configs[i].translations=r,labelDefault:e.configs[i].labelDefault,"onUpdate:labelDefault":r=>e.configs[i].labelDefault=r,modelValue:e.configs[i].value,"onUpdate:modelValue":r=>e.configs[i].value=r},null,8,["label","type","translations","onUpdate:translations","labelDefault","onUpdate:labelDefault","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const x=k(Y,[["render",Z]]),ee=`<template>
  <FSCol>
    <template
      v-for="(field, index) in fields"
      :key="field.type"
    >
      <FSDivider
        v-if="index > 0"
      />
      <FSMagicConfigField
        :label="field.label"
        :type="field.type"
        v-model:translations="configs[index].translations"
        v-model:labelDefault="configs[index].labelDefault"
        v-model="configs[index].value"
      />
    </template>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { MagicFieldType, PlotPer } from "@dative-gpi/foundation-shared-domain/enums";

interface MagicFieldConfig {
  labelDefault: string | null;
  translations: { languageCode: string; label: string }[];
  value: string | null;
}

const fields = [
  { type: MagicFieldType.NumberField, label: "Number field", value: null },
  { type: MagicFieldType.Switch, label: "Switch", value: null },
  { type: MagicFieldType.TextField, label: "Text field", value: null },
  { type: MagicFieldType.DateTimeField, label: "Date time field", value: null },
  { type: MagicFieldType.IconField, label: "Icon field", value: null },
  { type: MagicFieldType.TimeField, label: "Time field", value: null },
  { type: MagicFieldType.TimeStepField, label: "Time step field", value: null },
  { type: MagicFieldType.PlotPerField, label: "Plot per field", value: JSON.stringify({ plotPer: PlotPer.Group, groupingId: null }) }
];

export default defineComponent({
  name: "MagicConfigFieldVariations",
  setup() {
    const configs = ref<MagicFieldConfig[]>(fields.map((field) => ({
      labelDefault: field.label,
      translations: [],
      value: field.value
    })));

    return {
      configs,
      fields
    };
  }
});
<\/script>
`,rl={title:"Core/Components/Input fields/MagicConfigField",component:R,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={args:{label:"Number field",type:l.NumberField}},u={render:()=>O(x),parameters:{controls:{disable:!0},docs:{source:{code:ee}}}},sl=["Default","Variations"];var S,V,D;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(D=(V=s.parameters)==null?void 0:V.docs)==null?void 0:D.source}}};var C,M,N;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => h(MagicConfigFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicConfigFieldVariationsSource } } }
}`,...(N=(M=u.parameters)==null?void 0:M.docs)==null?void 0:N.source}}};export{s as Default,u as Variations,sl as __namedExportsOrder,rl as default};
