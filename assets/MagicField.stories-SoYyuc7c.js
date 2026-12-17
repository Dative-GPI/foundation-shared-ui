import{ag as O,V as re,c as y,al as I,am as u,m as _,P as ue,an as de,ao as r,as as i,b as c,at as F,au as b,ar as m,r as k,aq as P,F as h,aA as Z,B as ee,s as se}from"./iframe-CHdT1Dsh.js";import{F as pe}from"./FSSelectPlotPer-CDTLvZat.js";import{F as le}from"./FSSelectField-BOh6OSVh.js";import{_ as C}from"./FSIcon-CVpC2YIh.js";import{_ as D}from"./FSSpan-DOgtGiXg.js";import{_ as $}from"./FSRow-C4Mzg3R8.js";import{M as l,u as me}from"./useMagicFieldProvider-y0jOMsQx.js";import{u as ce}from"./useDateFormat-CVEh4H_O.js";import{c as fe,g as ye}from"./time-N-t_K49c.js";import{F as ae}from"./FSCol-TykoByYv.js";import{_ as B}from"./FSDivider-Bm8htLy0.js";import{_ as Fe}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-X1icxEVX.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./useColors-DcO9tLdB.js";import"./useSlots-C9B7MCtF.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSCard-DR1Ecsgv.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./useTextFonts-CWMYelCo.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BHCNP743.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./dialog-transition-CIn-DG6_.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./filter-sc8W92y7.js";import"./enumTools-BEsapygt.js";import"./charts-CcTvxvUc.js";import"./chartsTools-B8k3Ba-f.js";import"./applications-WAjZkOx7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const be=O({name:"FSMagicField",components:{FSSelectField:le,FSIcon:C,FSSpan:D,FSRow:$},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})},showGroupingAutocomplete:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e,{emit:o}){const{epochToShortTimeFormat:d}=ce(),{$tr:s}=re(),{get:g}=me(),p=y(()=>e.type===l.PlotPerField&&!e.showGroupingAutocomplete),a=y(()=>p.value?pe:g(e.type)),n=y(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||oe(t.value)}))),f=y(()=>{var t;if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return p.value?((t=JSON.parse(e.modelValue))==null?void 0:t.plotPer)??null:JSON.parse(e.modelValue);default:return e.modelValue}}),oe=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?s("magic-field.true","True"):s("magic-field.false","False");case l.DateTimeField:return d(parseFloat(t));case l.TimeField:return ye(parseFloat(t));case l.TimeStepField:return fe(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},ie=t=>{if(t==null){o("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:o("update:modelValue",t.toString());break;case l.TimeStepField:o("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:o("update:modelValue",JSON.stringify(p.value?{plotPer:t,groupingId:null}:t));break;default:o("update:modelValue",t);break}},ne=y(()=>{switch(e.type){case l.PlotPerField:return p.value?{}:{hidePlotPer:e.meta.showSelector===!1};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:f,bindedProps:ne,items:n,inputToValue:ie,fieldComponent:a}}});function ge(e,o,d,s,g,p){return e.props.useOnlyAllowedValues?(i(),u(le,_({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),de({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(i(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(i(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(i(),u(ue(e.fieldComponent),_({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const M=I(be,[["render",ge]]),U=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],ve=O({name:"MagicFieldVariations",setup(){const e=k(U.map(()=>null)),o=k(null);return{fields:U,MagicFieldType:l,plotPerValue:o,values:e}}});function Ve(e,o,d,s,g,p){return i(),u(ae,null,{default:r(()=>[(i(!0),P(h,null,Z(e.fields,(a,n)=>(i(),P(h,{key:a.type},[n>0?(i(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,modelValue:e.values[n],"onUpdate:modelValue":f=>e.values[n]=f},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[n]!=null?(i(),u(Fe,{key:1},{default:r(()=>[F(b(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[n])),1)]),_:2},1024)):m("",!0)],64))),128)),c(B),c(M,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const Se=I(ve,[["render",Ve]]),we=`<template>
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
