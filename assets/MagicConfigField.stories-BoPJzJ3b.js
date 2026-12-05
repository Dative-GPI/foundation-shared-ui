import{aa as P,c as b,af as k,ag as m,ai as d,am as o,M as U,al as $,b as n,r as h,ak as y,F as T,au as B,A as O}from"./iframe-KZFTAGMf.js";import{_ as I}from"./FSButtonRemoveIcon-DXr_voCG.js";import{_ as w}from"./FSButtonAddIcon-DMaM51xA.js";import{F as q}from"./FSTranslateField-C4cp-MzR.js";import{_ as p}from"./FSRow-DVcnl2k7.js";import{M as l,u as A}from"./useMagicFieldProvider-BlR8ZlfS.js";import{A as J,a as E,b as G,I as L,D as _,T as j,N as z}from"./rules-BFd1xjbu.js";import{P as H}from"./charts-CcTvxvUc.js";import{F as K}from"./FSCol-CzZjqlUv.js";import{_ as Q}from"./FSDivider-Dh5slcN7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-CMhSTukt.js";import"./FSRouterLink--h6V-zAw.js";import"./FSText-Ca9jLGbY.js";import"./useColors-C8eBSsqS.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSSpan-CIM7kD4T.js";import"./FSIcon-BLA9u7Nx.js";import"./css-CVvFac3y.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSCard-LqSVA9TF.js";import"./VProgressCircular-29htHq2y.js";import"./intersectionObserver-syuOUpaR.js";import"./attrs-MHE5gvkP.js";import"./FSDialogSubmit-BR-bXuIe.js";import"./FSFadeOut-BD6t33PG.js";import"./FSDialog-1WwFoNBh.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./anchor-D_5xqt-F.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./transition-C2AracA3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./FSTextField-CU3c0uHo.js";import"./FSBaseField-De38zAqj.js";import"./useRules-Bp52OV5s.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-CVbvLUfJ.js";import"./VLabel-CIXHvRK9.js";import"./VInput-CTdXMZc1.js";import"./density-DV2rsm8C.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./rounded-Cr2z7dM5.js";import"./index-D7lp_nxB.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-y2KYP3z8.js";import"./times-CqUFey1a.js";import"./useDateFormat-DpVUezpR.js";import"./startOfDay-C4pDH4rb.js";const W=P({name:"FSMagicConfigField",components:{FSButtonRemoveIcon:I,FSTranslateField:q,FSButtonAddIcon:w,FSRow:p},props:{type:{type:Number,required:!1,default:l.TextField},labelDefault:{type:String,required:!1,default:null},modelValue:{type:String,required:!1,default:null},translations:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:remove","click:add","update:modelValue","update:labelDefault","update:translations"],setup(e,{emit:a}){const{get:c}=A(),f=b(()=>{switch(e.type){case l.NumberField:return[z.required()];case l.TextField:return[j.required()];case l.DateTimeField:return[_.required()];case l.IconField:return[L.required()];case l.TimeField:return[G.required()];case l.TimeStepField:return[E.required()];case l.PlotPerField:return[J.required()]}return[]}),g=b(()=>{if(!e.modelValue)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}});return{props:e,MagicFieldType:l,valueToInput:g,rules:f,inputToValue:t=>{switch(t||a("update:modelValue",null),e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:a("update:modelValue",t.toString());break;case l.TimeStepField:a("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:a("update:modelValue",JSON.stringify(t));break;default:a("update:modelValue",t);break}},get:c}}});function X(e,a,c,f,g,F){return o(),m(p,{class:"fs-magic-config-field"},{default:d(()=>[e.props.type?(o(),m(U(e.get(e.props.type)),{key:0,class:"fs-magic-config-field-value",label:e.$tr("ui.common.value","Value"),disabled:e.props.disabled,required:!0,rules:e.rules,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},null,8,["label","disabled","rules","modelValue","onUpdate:modelValue"])):$("",!0),n(p,{gap:"24px"},{default:d(()=>[n(q,{label:e.$tr("entity.common.label","Label"),disabled:e.props.disabled,modelValue:e.props.labelDefault,translations:e.props.translations,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:labelDefault",t)),"onUpdate:translations":a[1]||(a[1]=t=>e.$emit("update:translations",t))},null,8,["label","disabled","modelValue","translations"]),n(p,{class:"fs-magic-config-field-actions",width:"hug",wrap:!1},{default:d(()=>[n(I,{onClick:a[2]||(a[2]=t=>e.$emit("click:remove"))}),n(w,{onClick:a[3]||(a[3]=t=>e.$emit("click:add"))})]),_:1})]),_:1})]),_:1})}const R=k(W,[["render",X]]),v=[{type:l.NumberField,label:"Number field",value:null},{type:l.Switch,label:"Switch",value:null},{type:l.TextField,label:"Text field",value:null},{type:l.DateTimeField,label:"Date time field",value:null},{type:l.IconField,label:"Icon field",value:null},{type:l.TimeField,label:"Time field",value:null},{type:l.TimeStepField,label:"Time step field",value:null},{type:l.PlotPerField,label:"Plot per field",value:JSON.stringify({plotPer:H.Group,groupingId:null})}],Y=P({name:"MagicConfigFieldVariations",setup(){return{configs:h(v.map(a=>({labelDefault:a.label,translations:[],value:a.value}))),fields:v}}});function Z(e,a,c,f,g,F){return o(),m(K,null,{default:d(()=>[(o(!0),y(T,null,B(e.fields,(t,i)=>(o(),y(T,{key:t.type},[i>0?(o(),m(Q,{key:0})):$("",!0),n(R,{label:t.label,type:t.type,translations:e.configs[i].translations,"onUpdate:translations":r=>e.configs[i].translations=r,labelDefault:e.configs[i].labelDefault,"onUpdate:labelDefault":r=>e.configs[i].labelDefault=r,modelValue:e.configs[i].value,"onUpdate:modelValue":r=>e.configs[i].value=r},null,8,["label","type","translations","onUpdate:translations","labelDefault","onUpdate:labelDefault","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const x=k(Y,[["render",Z]]),ee=`<template>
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
