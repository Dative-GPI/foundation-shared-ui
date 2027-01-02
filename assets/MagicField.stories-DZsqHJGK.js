import{ai as O,V as re,c as y,an as I,ao as u,m as _,P as ue,ap as de,aq as r,au as i,b as c,av as F,aw as b,at as m,r as k,as as P,F as h,aC as Z,B as ee,s as se}from"./iframe-BZsqeLBb.js";import{F as pe}from"./FSSelectPlotPer-BUnVAahc.js";import{F as le}from"./FSSelectField-CrDQ5Epx.js";import{_ as C}from"./FSIcon-DWZ01_in.js";import{_ as D}from"./FSSpan-DTzyEGSz.js";import{_ as $}from"./FSRow-vPS4VLa_.js";import{M as l,u as me}from"./useMagicFieldProvider-Db9pDTDb.js";import{u as ce}from"./useDateFormat-CYsAyulJ.js";import{c as fe,g as ye}from"./time-C2drMeIx.js";import{F as ae}from"./FSCol-8MuK0pJp.js";import{_ as B}from"./FSDivider-B2NNN02R.js";import{_ as Fe}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-BjB65kqN.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./useColors-DeJ_VLVt.js";import"./useSlots-DHV7VP0K.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSCard-CncrDUIk.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./useTextFonts-BkQTNUH_.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-_9trcx1E.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./dialog-transition-7uW1tzuc.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./VSlideGroup-3QKz2dsJ.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSLoader-BpOhitlN.js";import"./elevation-Bw2bGvmO.js";import"./FSRadio-B7lLCQMS.js";import"./VSelect-gyWdEDZn.js";import"./VList-CxKEJCWT.js";import"./border-BlNtXuF2.js";import"./variant-C0drAuqY.js";import"./VImg-BIJCW5vd.js";import"./VMenu-BwHkPzxJ.js";import"./filter-Br4YL1b9.js";import"./enumTools-BEsapygt.js";import"./charts-CcTvxvUc.js";import"./chartsTools-jaAh_ot7.js";import"./applications-WAjZkOx7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const be=O({name:"FSMagicField",components:{FSSelectField:le,FSIcon:C,FSSpan:D,FSRow:$},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})},showGroupingAutocomplete:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e,{emit:o}){const{epochToShortTimeFormat:d}=ce(),{$tr:s}=re(),{get:g}=me(),p=y(()=>e.type===l.PlotPerField&&!e.showGroupingAutocomplete),a=y(()=>p.value?pe:g(e.type)),n=y(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||oe(t.value)}))),f=y(()=>{var t;if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return p.value?((t=JSON.parse(e.modelValue))==null?void 0:t.plotPer)??null:JSON.parse(e.modelValue);default:return e.modelValue}}),oe=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?s("magic-field.true","True"):s("magic-field.false","False");case l.DateTimeField:return d(parseFloat(t));case l.TimeField:return ye(parseFloat(t));case l.TimeStepField:return fe(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},ie=t=>{if(t==null){o("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:o("update:modelValue",t.toString());break;case l.TimeStepField:o("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:o("update:modelValue",JSON.stringify(p.value?{plotPer:t,groupingId:null}:t));break;default:o("update:modelValue",t);break}},ne=y(()=>{switch(e.type){case l.PlotPerField:return p.value?{}:{hidePlotPer:e.meta.showSelector===!1};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:f,bindedProps:ne,items:n,inputToValue:ie,fieldComponent:a}}});function ge(e,o,d,s,g,p){return e.props.useOnlyAllowedValues?(i(),u(le,_({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),de({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(i(),u(ue(e.fieldComponent),_({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const M=I(be,[["render",ge]]),U=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],ve=O({name:"MagicFieldVariations",setup(){const e=k(U.map(()=>null)),o=k(null);return{fields:U,MagicFieldType:l,plotPerValue:o,values:e}}});function Ve(e,o,d,s,g,p){return i(),u(ae,null,{default:r(()=>[(i(!0),P(h,null,Z(e.fields,(a,n)=>(i(),P(h,{key:a.type},[n>0?(i(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,modelValue:e.values[n],"onUpdate:modelValue":f=>e.values[n]=f},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[n]!=null?(i(),u(Fe,{key:1},{default:r(()=>[F(b(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[n])),1)]),_:2},1024)):m("",!0)],64))),128)),c(B),c(M,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const we=I(ve,[["render",Ve]]),Se=`<template>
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
`,A=[{type:l.NumberField,label:"Number field",allowedValues:[{value:"1",label:"One"},{value:"2",label:"Two"},{value:"3",label:""}]},{type:l.Switch,label:"Switch",allowedValues:[{value:"false",label:"I don't think so"},{value:"true",label:""}]},{type:l.TextField,label:"Text field",allowedValues:[{value:"value a",label:"Label A"},{value:"value b",label:"Label B"},{value:"value c",label:""}]},{type:l.DateTimeField,label:"Date time field",allowedValues:[{value:"1704067200000",label:"First of January 2024"},{value:"567993600000",label:"A long time ago"},{value:"1735689600000",label:""}]},{type:l.IconField,label:"Icon field",allowedValues:[{value:"mdi-account",label:"Account icon"},{value:"mdi-account-circle",label:""}]},{type:l.TimeField,label:"Time field",allowedValues:[{value:"900",label:"Quarter hour"},{value:"1800",label:""},{value:"7200",label:""}]}],Te=O({name:"MagicFieldSelects",setup(){const e=k(A.map(()=>null));return{fields:A,values:e}}});function Pe(e,o,d,s,g,p){return i(),u(ae,null,{default:r(()=>[(i(!0),P(h,null,Z(e.fields,(a,n)=>(i(),P(h,{key:a.type},[n>0?(i(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,useOnlyAllowedValues:!0,allowedValues:a.allowedValues,modelValue:e.values[n],"onUpdate:modelValue":f=>e.values[n]=f},null,8,["label","type","allowedValues","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const he=I(Te,[["render",Pe]]),Me=`<template>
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
`;se();const{expect:N,fn:te,within:Ne}=__STORYBOOK_MODULE_TEST__,na={title:"Core/Components/Input fields/MagicField",component:M,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},v={args:{label:"Number field",type:l.NumberField}},V={render:()=>ee(we),parameters:{controls:{disable:!0},docs:{source:{code:Se}}}},w={render:()=>ee(he),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},S={args:{type:l.NumberField,modelValue:"3","onUpdate:modelValue":te()},play:async({canvas:e,userEvent:o,args:d})=>{await o.clear(await e.findByDisplayValue("3")),await N(d["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(d["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null)}},T={args:{type:l.PlotPerField,showGroupingAutocomplete:!1,modelValue:JSON.stringify({plotPer:2,groupingId:null}),"onUpdate:modelValue":te()},play:async({canvas:e,canvasElement:o,userEvent:d,args:s})=>{await d.click(await e.findByRole("combobox")),await d.click(await Ne(o.ownerDocument.body).findByText("Personalized")),await N(s["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(JSON.stringify({plotPer:6,groupingId:null}))}},ra=["Default","Variations","Selects","EmptiedNumberEmitsNull","PlotPerWithoutGrouping"];var E,J,x;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(x=(J=v.parameters)==null?void 0:J.docs)==null?void 0:x.source}}};var L,H,q;V.parameters={...V.parameters,docs:{...(L=V.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(MagicFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldVariationsSource } } }
}`,...(q=(H=V.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};var G,W,R;w.parameters={...w.parameters,docs:{...(G=w.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => h(MagicFieldSelects),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldSelectsSource } } }
}`,...(R=(W=w.parameters)==null?void 0:W.docs)==null?void 0:R.source}}};var z,Q,j;S.parameters={...S.parameters,docs:{...(z=S.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    type: MagicFieldType.NumberField,
    modelValue: "3",
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.clear(await canvas.findByDisplayValue("3"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null);
  }
}`,...(j=(Q=S.parameters)==null?void 0:Q.docs)==null?void 0:j.source}}};var K,Y,X;T.parameters={...T.parameters,docs:{...(K=T.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    type: MagicFieldType.PlotPerField,
    showGroupingAutocomplete: false,
    modelValue: JSON.stringify({ plotPer: 2, groupingId: null }),
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("combobox"));
    // Les éléments du menu de FSAutocompleteField n'ont pas le rôle \`option\` : on les trouve par leur texte.
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByText("Personalized"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(JSON.stringify({ plotPer: 6, groupingId: null }));
  }
}`,...(X=(Y=T.parameters)==null?void 0:Y.docs)==null?void 0:X.source}}};export{v as Default,S as EmptiedNumberEmitsNull,T as PlotPerWithoutGrouping,w as Selects,V as Variations,ra as __namedExportsOrder,na as default};
