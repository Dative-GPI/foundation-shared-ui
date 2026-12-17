import{ag as O,V as re,c as y,al as I,am as u,m as _,P as ue,an as de,ao as r,as as i,b as c,at as F,au as b,ar as m,r as k,aq as P,F as h,aA as Z,B as ee,s as se}from"./iframe-B4pK-IKK.js";import{F as pe}from"./FSSelectPlotPer-D_3WT9pF.js";import{F as le}from"./FSSelectField-W2QKME_e.js";import{_ as C}from"./FSIcon-fd8zgc1y.js";import{_ as D}from"./FSSpan-D__xtPXl.js";import{_ as $}from"./FSRow-DNH4slfy.js";import{M as l,u as me}from"./useMagicFieldProvider-qNQZh2cS.js";import{u as ce}from"./useDateFormat-DtvuNfe2.js";import{c as fe,g as ye}from"./time-BXiodxPN.js";import{F as ae}from"./FSCol-BoTXoxNu.js";import{_ as B}from"./FSDivider-YTMX9GiC.js";import{_ as Fe}from"./FSText-BKQzWpfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-DHmHUxqt.js";import"./FSSearchField-zar1YX7l.js";import"./FSTextField-giR4Iv0n.js";import"./FSBaseField-Cjj2sVJl.js";import"./useRules-7d5QhEFm.js";import"./useColors-mqfpXsmO.js";import"./useSlots-_vXim9Ks.js";import"./VInput-ACMQU6yY.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./FSButton-CP8xiyWj.js";import"./FSRouterLink-MniU8QuP.js";import"./FSCard-Drjh_a42.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./attrs-MHE5gvkP.js";import"./useTextFonts-yUQu_fel.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./anchor-B_aSHcVB.js";import"./rounded-yrQoEyeS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D_tJYghF.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dgu8HksN.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DtrwfbN6.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./dialog-transition-CaZO3Sjo.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./VSlideGroup-U0HgitXK.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./filter-B4kWj1eq.js";import"./enumTools-BEsapygt.js";import"./charts-CcTvxvUc.js";import"./chartsTools-BTTvf12N.js";import"./applications-WAjZkOx7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const be=O({name:"FSMagicField",components:{FSSelectField:le,FSIcon:C,FSSpan:D,FSRow:$},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})},showGroupingAutocomplete:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e,{emit:o}){const{epochToShortTimeFormat:d}=ce(),{$tr:s}=re(),{get:g}=me(),p=y(()=>e.type===l.PlotPerField&&!e.showGroupingAutocomplete),a=y(()=>p.value?pe:g(e.type)),n=y(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||oe(t.value)}))),f=y(()=>{var t;if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return p.value?((t=JSON.parse(e.modelValue))==null?void 0:t.plotPer)??null:JSON.parse(e.modelValue);default:return e.modelValue}}),oe=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?s("magic-field.true","True"):s("magic-field.false","False");case l.DateTimeField:return d(parseFloat(t));case l.TimeField:return ye(parseFloat(t));case l.TimeStepField:return fe(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},ie=t=>{if(t==null){o("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:o("update:modelValue",t.toString());break;case l.TimeStepField:o("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:o("update:modelValue",JSON.stringify(p.value?{plotPer:t,groupingId:null}:t));break;default:o("update:modelValue",t);break}},ne=y(()=>{switch(e.type){case l.PlotPerField:return p.value?{}:{hidePlotPer:e.meta.showSelector===!1};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:f,bindedProps:ne,items:n,inputToValue:ie,fieldComponent:a}}});function ge(e,o,d,s,g,p){return e.props.useOnlyAllowedValues?(i(),u(le,_({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),de({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(i(),u(ue(e.fieldComponent),_({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const M=I(be,[["render",ge]]),U=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],ve=O({name:"MagicFieldVariations",setup(){const e=k(U.map(()=>null)),o=k(null);return{fields:U,MagicFieldType:l,plotPerValue:o,values:e}}});function Ve(e,o,d,s,g,p){return i(),u(ae,null,{default:r(()=>[(i(!0),P(h,null,Z(e.fields,(a,n)=>(i(),P(h,{key:a.type},[n>0?(i(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,modelValue:e.values[n],"onUpdate:modelValue":f=>e.values[n]=f},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[n]!=null?(i(),u(Fe,{key:1},{default:r(()=>[F(b(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[n])),1)]),_:2},1024)):m("",!0)],64))),128)),c(B),c(M,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const Se=I(ve,[["render",Ve]]),we=`<template>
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
`;se();const{expect:N,fn:te,within:Ne}=__STORYBOOK_MODULE_TEST__,ia={title:"Core/Components/Input fields/MagicField",component:M,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},v={args:{label:"Number field",type:l.NumberField}},V={render:()=>ee(Se),parameters:{controls:{disable:!0},docs:{source:{code:we}}}},S={render:()=>ee(he),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},w={args:{type:l.NumberField,modelValue:"3","onUpdate:modelValue":te()},play:async({canvas:e,userEvent:o,args:d})=>{await o.clear(await e.findByDisplayValue("3")),await N(d["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(d["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null)}},T={args:{type:l.PlotPerField,showGroupingAutocomplete:!1,modelValue:JSON.stringify({plotPer:2,groupingId:null}),"onUpdate:modelValue":te()},play:async({canvas:e,canvasElement:o,userEvent:d,args:s})=>{await d.click(await e.findByRole("combobox")),await d.click(await Ne(o.ownerDocument.body).findByText("Personalized")),await N(s["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(JSON.stringify({plotPer:6,groupingId:null}))}},na=["Default","Variations","Selects","EmptiedNumberEmitsNull","PlotPerWithoutGrouping"];var E,J,x;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    label: "Number field",
    type: MagicFieldType.NumberField
  }
}`,...(x=(J=v.parameters)==null?void 0:J.docs)==null?void 0:x.source}}};var L,H,q;V.parameters={...V.parameters,docs:{...(L=V.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(MagicFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldVariationsSource } } }
}`,...(q=(H=V.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};var G,W,R;S.parameters={...S.parameters,docs:{...(G=S.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => h(MagicFieldSelects),
  parameters: { controls: { disable: true }, docs: { source: { code: MagicFieldSelectsSource } } }
}`,...(R=(W=S.parameters)==null?void 0:W.docs)==null?void 0:R.source}}};var z,Q,j;w.parameters={...w.parameters,docs:{...(z=w.parameters)==null?void 0:z.docs,source:{originalSource:`{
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
}`,...(j=(Q=w.parameters)==null?void 0:Q.docs)==null?void 0:j.source}}};var K,Y,X;T.parameters={...T.parameters,docs:{...(K=T.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(X=(Y=T.parameters)==null?void 0:Y.docs)==null?void 0:X.source}}};export{v as Default,w as EmptiedNumberEmitsNull,T as PlotPerWithoutGrouping,S as Selects,V as Variations,na as __namedExportsOrder,ia as default};
