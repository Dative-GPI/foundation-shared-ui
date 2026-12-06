import{ag as U,c as y,ah as B,ai as f,ak as m,ao as r,N as _,an as h,b as o,r as E,am as T,F as v,aw as J,B as L,s as H}from"./iframe-Duwswhw1.js";import{_ as R}from"./FSButtonRemoveIcon-CxoHeBvf.js";import{_ as q}from"./FSButtonAddIcon-CwDJMsx2.js";import{F as O}from"./FSTranslateField-BAi_xTAU.js";import{_ as c}from"./FSRow-CyEp6LcL.js";import{M as l,u as W}from"./useMagicFieldProvider-Nd_FmGIA.js";import{A as G,a as Z,b as K,I as Y,D as j,T as z,N as Q}from"./rules-y_5UqQmn.js";import{P as X}from"./charts-CcTvxvUc.js";import{F as x}from"./FSCol-BiSBu27b.js";import{_ as ee}from"./FSDivider-CYTn-9Y4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useColors-DsH6avu4.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./css-CLUuspLV.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./useRules-CDOpGWQI.js";import"./VInput-D4JaZ_2l.js";import"./index-Cg95I4zE.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./FSDialogSubmit-d5xbL-ni.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSDialog-BXFsGoRS.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./dialog-transition-Dxerd7dw.js";import"./useConfirmEdit-C-uBmJKK.js";import"./props-CkbQL5BV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VzjD-Czl.js";import"./times-CqUFey1a.js";import"./useDateFormat-BZsOaggl.js";import"./startOfDay-C4pDH4rb.js";const le=U({name:"FSMagicConfigField",components:{FSButtonRemoveIcon:R,FSTranslateField:O,FSButtonAddIcon:q,FSRow:c},props:{type:{type:Number,required:!1,default:l.TextField},labelDefault:{type:String,required:!1,default:null},modelValue:{type:String,required:!1,default:null},translations:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:remove","click:add","update:modelValue","update:labelDefault","update:translations"],setup(e,{emit:a}){const{get:n}=W(),g=y(()=>{switch(e.type){case l.NumberField:return[Q.required()];case l.TextField:return[z.required()];case l.DateTimeField:return[j.required()];case l.IconField:return[Y.required()];case l.TimeField:return[K.required()];case l.TimeStepField:return[Z.required()];case l.PlotPerField:return[G.required()]}return[]}),b=y(()=>{if(!e.modelValue)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}});return{props:e,MagicFieldType:l,valueToInput:b,rules:g,inputToValue:t=>{if(t==null){a("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:a("update:modelValue",t.toString());break;case l.TimeStepField:a("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:a("update:modelValue",JSON.stringify(t));break;default:a("update:modelValue",t);break}},get:n}}});function ae(e,a,n,g,b,F){return r(),f(c,{class:"fs-magic-config-field"},{default:m(()=>[e.props.type?(r(),f(_(e.get(e.props.type)),{key:0,class:"fs-magic-config-field-value",label:e.$tr("ui.common.value","Value"),disabled:e.props.disabled,required:!0,rules:e.rules,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},null,8,["label","disabled","rules","modelValue","onUpdate:modelValue"])):h("",!0),o(c,{gap:"24px"},{default:m(()=>[o(O,{label:e.$tr("entity.common.label","Label"),disabled:e.props.disabled,modelValue:e.props.labelDefault,translations:e.props.translations,"onUpdate:modelValue":a[0]||(a[0]=t=>e.$emit("update:labelDefault",t)),"onUpdate:translations":a[1]||(a[1]=t=>e.$emit("update:translations",t))},null,8,["label","disabled","modelValue","translations"]),o(c,{class:"fs-magic-config-field-actions",width:"hug",wrap:!1},{default:m(()=>[o(R,{onClick:a[2]||(a[2]=t=>e.$emit("click:remove"))}),o(q,{onClick:a[3]||(a[3]=t=>e.$emit("click:add"))})]),_:1})]),_:1})]),_:1})}const A=B(le,[["render",ae]]),V=[{type:l.NumberField,label:"Number field",value:null},{type:l.Switch,label:"Switch",value:null},{type:l.TextField,label:"Text field",value:null},{type:l.DateTimeField,label:"Date time field",value:null},{type:l.IconField,label:"Icon field",value:null},{type:l.TimeField,label:"Time field",value:null},{type:l.TimeStepField,label:"Time step field",value:null},{type:l.PlotPerField,label:"Plot per field",value:JSON.stringify({plotPer:X.Group,groupingId:null})}],te=U({name:"MagicConfigFieldVariations",setup(){return{configs:E(V.map(a=>({labelDefault:a.label,translations:[],value:a.value}))),fields:V}}});function ie(e,a,n,g,b,F){return r(),f(x,null,{default:m(()=>[(r(!0),T(v,null,J(e.fields,(t,i)=>(r(),T(v,{key:t.type},[i>0?(r(),f(ee,{key:0})):h("",!0),o(A,{label:t.label,type:t.type,translations:e.configs[i].translations,"onUpdate:translations":s=>e.configs[i].translations=s,labelDefault:e.configs[i].labelDefault,"onUpdate:labelDefault":s=>e.configs[i].labelDefault=s,modelValue:e.configs[i].value,"onUpdate:modelValue":s=>e.configs[i].value=s},null,8,["label","type","translations","onUpdate:translations","labelDefault","onUpdate:labelDefault","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const ne=B(te,[["render",ie]]),oe=`<template>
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
`;H();const{expect:S,fn:re}=__STORYBOOK_MODULE_TEST__,bl={title:"Core/Components/Input fields/MagicConfigField",component:A,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{label:"Number field",type:l.NumberField}},u={render:()=>L(ne),parameters:{controls:{disable:!0},docs:{source:{code:oe}}}},p={args:{label:"Number field",type:l.NumberField,"onUpdate:modelValue":re()},play:async({canvas:e,userEvent:a,args:n})=>{await a.type((await e.findAllByRole("textbox"))[0],"0"),await S(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith("0"),await S(n["onUpdate:modelValue"]).not.toHaveBeenCalledWith(null)}},Fl=["Default","Variations","ZeroIsAValue"];var C,D,N;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(N=(D=d.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var M,w,P;u.parameters={...u.parameters,docs:{...(M=u.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => h(MagicConfigFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicConfigFieldVariationsSource } } }
}`,...(P=(w=u.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var k,I,$;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
}`,...($=(I=p.parameters)==null?void 0:I.docs)==null?void 0:$.source}}};export{d as Default,u as Variations,p as ZeroIsAValue,Fl as __namedExportsOrder,bl as default};
