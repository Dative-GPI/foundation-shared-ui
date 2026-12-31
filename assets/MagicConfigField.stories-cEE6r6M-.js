import{ah as B,c as y,am as U,an as f,ap as m,at as r,P as _,as as h,b as o,r as E,ar as T,F as v,aB as J,B as L,s as H}from"./iframe-CBSP965r.js";import{_ as R}from"./FSButtonRemoveIcon-glmJmTvd.js";import{_ as q}from"./FSButtonAddIcon-bnDUfYM5.js";import{F as O}from"./FSTranslateField-Cqp75R-U.js";import{_ as c}from"./FSRow-BKKDkAVt.js";import{M as l,u as W}from"./useMagicFieldProvider-DeEW86Vg.js";import{A as G,a as Z,b as K,I as Y,D as j,T as z,N as Q}from"./rules-COZPApQQ.js";import{P as X}from"./charts-CcTvxvUc.js";import{F as x}from"./FSCol-C6hAAl5_.js";import{_ as ee}from"./FSDivider-PeXeu37P.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-CYG9BlzJ.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSText-al-eTlJz.js";import"./useColors-B9Ga33B2.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSSpan-YX63x6Ec.js";import"./FSIcon-BX4CHYfq.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./attrs-MHE5gvkP.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./useRules-DHEvbS3S.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./FSDialogSubmit-C4TFCErR.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSDialog-BymzCjYf.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./dialog-transition-zJH15o0d.js";import"./useConfirmEdit-CDptxxA3.js";import"./props-CkbQL5BV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BeW6KA-g.js";import"./times-CqUFey1a.js";import"./useDateFormat-BlSuDAB4.js";import"./startOfDay-C4pDH4rb.js";const le=B({name:"FSMagicConfigField",components:{FSButtonRemoveIcon:R,FSTranslateField:O,FSButtonAddIcon:q,FSRow:c},props:{type:{type:Number,required:!1,default:l.TextField},labelDefault:{type:String,required:!1,default:null},modelValue:{type:String,required:!1,default:null},translations:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:remove","click:add","update:modelValue","update:labelDefault","update:translations"],setup(e,{emit:a}){const{get:n}=W(),g=y(()=>{switch(e.type){case l.NumberField:return[Q.required()];case l.TextField:return[z.required()];case l.DateTimeField:return[j.required()];case l.IconField:return[Y.required()];case l.TimeField:return[K.required()];case l.TimeStepField:return[Z.required()];case l.PlotPerField:return[G.required()]}return[]}),b=y(()=>{if(!e.modelValue)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}});return{props:e,MagicFieldType:l,valueToInput:b,rules:g,inputToValue:t=>{if(t==null){a("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:a("update:modelValue",t.toString());break;case l.TimeStepField:a("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:a("update:modelValue",JSON.stringify(t));break;default:a("update:modelValue",t);break}},get:n}}});function ae(e,a,n,g,b,F){return r(),f(c,{class:"fs-magic-config-field"},{default:m(()=>[e.props.type?(r(),f(_(e.get(e.props.type)),{key:0,class:"fs-magic-config-field-value",label:e.$tr("ui.common.value","Value"),disabled:e.props.disabled,required:!0,rules:e.rules,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},null,8,["label","disabled","rules","modelValue","onUpdate:modelValue"])):h("",!0),o(c,{gap:"24px"},{default:m(()=>[o(O,{label:e.$tr("entity.common.label","Label"),disabled:e.props.disabled,modelValue:e.props.labelDefault,translations:e.props.translations,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:labelDefault",t)),"onUpdate:translations":a[1]||(a[1]=t=>e.$emit("update:translations",t))},null,8,["label","disabled","modelValue","translations"]),o(c,{class:"fs-magic-config-field-actions",width:"hug",wrap:!1},{default:m(()=>[o(R,{onClick:a[2]||(a[2]=t=>e.$emit("click:remove"))}),o(q,{onClick:a[3]||(a[3]=t=>e.$emit("click:add"))})]),_:1})]),_:1})]),_:1})}const A=U(le,[["render",ae]]),V=[{type:l.NumberField,label:"Number field",value:null},{type:l.Switch,label:"Switch",value:null},{type:l.TextField,label:"Text field",value:null},{type:l.DateTimeField,label:"Date time field",value:null},{type:l.IconField,label:"Icon field",value:null},{type:l.TimeField,label:"Time field",value:null},{type:l.TimeStepField,label:"Time step field",value:null},{type:l.PlotPerField,label:"Plot per field",value:JSON.stringify({plotPer:X.Group,groupingId:null})}],te=B({name:"MagicConfigFieldVariations",setup(){return{configs:E(V.map(a=>({labelDefault:a.label,translations:[],value:a.value}))),fields:V}}});function ie(e,a,n,g,b,F){return r(),f(x,null,{default:m(()=>[(r(!0),T(v,null,J(e.fields,(t,i)=>(r(),T(v,{key:t.type},[i>0?(r(),f(ee,{key:0})):h("",!0),o(A,{label:t.label,type:t.type,translations:e.configs[i].translations,"onUpdate:translations":s=>e.configs[i].translations=s,labelDefault:e.configs[i].labelDefault,"onUpdate:labelDefault":s=>e.configs[i].labelDefault=s,modelValue:e.configs[i].value,"onUpdate:modelValue":s=>e.configs[i].value=s},null,8,["label","type","translations","onUpdate:translations","labelDefault","onUpdate:labelDefault","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const ne=U(te,[["render",ie]]),oe=`<template>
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
`;H();const{expect:S,fn:re}=__STORYBOOK_MODULE_TEST__,Fl={title:"Core/Components/Input fields/MagicConfigField",component:A,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Number field",type:l.NumberField}},u={render:()=>L(ne),parameters:{controls:{disable:!0},docs:{source:{code:oe}}}},p={args:{label:"Number field",type:l.NumberField,"onUpdate:modelValue":re()},play:async({canvas:e,userEvent:a,args:n})=>{await a.type((await e.findAllByRole("textbox"))[0],"0"),await S(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith("0"),await S(n["onUpdate:modelValue"]).not.toHaveBeenCalledWith(null)}},yl=["Default","Variations","ZeroIsAValue"];var C,D,N;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(N=(D=d.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var M,P,w;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(MagicConfigFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicConfigFieldVariationsSource } } }
}`,...(w=(P=u.parameters)==null?void 0:P.docs)==null?void 0:w.source}}};var k,I,$;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    // Le premier champ : la valeur (le second est le libellé).
    await userEvent.type((await canvas.findAllByRole("textbox"))[0], "0");
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith("0");
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalledWith(null);
  }
}`,...($=(I=p.parameters)==null?void 0:I.docs)==null?void 0:$.source}}};export{d as Default,u as Variations,p as ZeroIsAValue,yl as __namedExportsOrder,Fl as default};
