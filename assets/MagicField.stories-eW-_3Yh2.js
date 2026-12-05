import{ac as D,S as K,c as M,ah as I,ai as u,m as C,M as W,aj as X,ak as n,ao as i,b as s,ap as c,aq as f,an as d,r as h,am as V,F as T,aw as R,A as x}from"./iframe-gJb_tfno.js";import{F as z}from"./FSSelectField-DNfRbvv8.js";import{_ as P}from"./FSIcon-B3gFqD9v.js";import{_ as k}from"./FSSpan-aX1ONj3t.js";import{_ as N}from"./FSRow-INmIKFdh.js";import{M as l,u as Y}from"./useMagicFieldProvider-ZNOyQosT.js";import{u as Z}from"./useDateFormat-DMw78emP.js";import{c as ee,g as le}from"./time-CeG25Mfe.js";import{F as G}from"./FSCol-CRfJNEao.js";import{_ as $}from"./FSDivider-CbuUWkMU.js";import{_ as ae}from"./FSText-BnJiFy9S.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DFPBTODd.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./anchor-CHd9m5zH.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./transition-Cn4y-kzG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./attrs-MHE5gvkP.js";import"./useSlots-CBOFDV7Z.js";import"./VSlideGroup-hB7nw8oN.js";import"./index-CDgzm9bu.js";import"./group-BiQ6MY7f.js";import"./VIcon-C4B1HlwY.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./FSBaseField-BlPpywY8.js";import"./FSTextField-DHo1n3FT.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./VLabel-Csx90f7h.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const te=D({name:"FSMagicField",components:{FSSelectField:z,FSIcon:P,FSSpan:k,FSRow:N},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})}},emits:["update:modelValue"],setup(e,{emit:r}){const{epochToShortTimeFormat:F}=Z(),{$tr:p}=K(),{get:b}=Y(),y=M(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||o(t.value)}))),a=M(()=>{if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:case l.PlotPerField:return JSON.parse(e.modelValue);default:return e.modelValue}}),o=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?p("magic-field.true","True"):p("magic-field.false","False");case l.DateTimeField:return F(parseFloat(t));case l.TimeField:return le(parseFloat(t));case l.TimeStepField:return ee(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},m=t=>{switch(t==null&&r("update:modelValue",null),e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:r("update:modelValue",t.toString());break;case l.TimeStepField:case l.PlotPerField:r("update:modelValue",JSON.stringify(t));break;default:r("update:modelValue",t);break}},H=M(()=>{switch(e.type){case l.PlotPerField:return{showSelector:e.meta.showSelector??!0};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:a,bindedProps:H,items:y,inputToValue:m,get:b}}});function ie(e,r,F,p,b,y){return e.props.useOnlyAllowedValues?(i(),u(z,C({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),X({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:n(({item:a})=>[s(N,{align:"center-center",wrap:!1},{default:n(()=>[a.raw.value?(i(),u(P,{key:0},{default:n(()=>[c(f(a.raw.value),1)]),_:2},1024)):d("",!0),a.raw.value!==a.raw.label?(i(),u(k,{key:1},{default:n(()=>[c(f(a.raw.label),1)]),_:2},1024)):d("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:n(({item:a})=>[s(N,{align:"center-center",wrap:!1},{default:n(()=>[a.raw.value?(i(),u(P,{key:0},{default:n(()=>[c(f(a.raw.value),1)]),_:2},1024)):d("",!0),a.raw.value!==a.raw.label?(i(),u(k,{key:1},{default:n(()=>[c(f(a.raw.label),1)]),_:2},1024)):d("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(i(),u(W(e.get(e.props.type)),C({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const w=I(te,[["render",ie]]),_=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],re=D({name:"MagicFieldVariations",setup(){const e=h(_.map(()=>null)),r=h(null);return{fields:_,MagicFieldType:l,plotPerValue:r,values:e}}});function oe(e,r,F,p,b,y){return i(),u(G,null,{default:n(()=>[(i(!0),V(T,null,R(e.fields,(a,o)=>(i(),V(T,{key:a.type},[o>0?(i(),u($,{key:0})):d("",!0),s(w,{label:a.label,type:a.type,modelValue:e.values[o],"onUpdate:modelValue":m=>e.values[o]=m},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[o]!=null?(i(),u(ae,{key:1},{default:n(()=>[c(f(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[o])),1)]),_:2},1024)):d("",!0)],64))),128)),s($),s(w,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":r[0]||(r[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const ne=I(re,[["render",oe]]),ue=`<template>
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
