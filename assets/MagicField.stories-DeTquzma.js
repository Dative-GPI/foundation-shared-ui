import{af as O,U as re,c as y,ak as I,al as u,m as U,N as ue,am as de,an as r,ar as n,b as c,as as F,at as b,aq as m,r as k,ap as P,F as h,az as Z,B as ee,s as se}from"./iframe-DroBzPkr.js";import{F as pe}from"./FSSelectPlotPer-CODZ-Igb.js";import{F as le}from"./FSSelectField-uFl3dNsj.js";import{_ as C}from"./FSIcon-BgZN47n8.js";import{_ as D}from"./FSSpan-Cw5dnHah.js";import{_ as $}from"./FSRow-BGc1z4Ma.js";import{M as l,u as me}from"./useMagicFieldProvider-zSqulrtj.js";import{u as ce}from"./useDateFormat-Czydfr7V.js";import{c as fe,g as ye}from"./time-Aaf67y1H.js";import{F as ae}from"./FSCol-Dz7iMIFH.js";import{_ as B}from"./FSDivider-CdC3nMxj.js";import{_ as Fe}from"./FSText-vgHZ-RwU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-Bzim3_Qy.js";import"./FSSearchField-B4l8pwvt.js";import"./FSTextField-BTeXLLlw.js";import"./FSBaseField-Bz4dzW7-.js";import"./useRules-CIlIEWKU.js";import"./useColors-C-alLrGn.js";import"./useSlots-DgjIzSMg.js";import"./VInput-B2Dw3prb.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSCard-CQrRD5Y9.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C6VbxGBC.js";import"./VField-COtVctcA.js";import"./VLabel-D81aA4U9.js";import"./loader-BoBzRyGh.js";import"./VProgressLinear-B5W0bmV_.js";import"./anchor-DH_rRwF3.js";import"./rounded-OxW_wOKs.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D_n6BQb4.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BOVVIsX2.js";import"./VDialog-DVRp50wG.js";import"./VOverlay-BZF6cYsY.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./dialog-transition-D--AuTLU.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./VSlideGroup-CLDo7b2Y.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSToggleSet-DhtjJ14D.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSCheckbox-CM3LNM8q.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./index-Dx5SifRc.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSLoader-DTQnvU58.js";import"./elevation-137tbTUW.js";import"./FSRadio-CfiJxwa3.js";import"./VSelect-B6sB5OZB.js";import"./VList-ChzKVL4j.js";import"./border-DCdEYbwJ.js";import"./variant-CUfRobz_.js";import"./VImg-CHM_4w1w.js";import"./VMenu-D7iBYDRT.js";import"./filter-CdvWW0FL.js";import"./enumTools-BEsapygt.js";import"./charts-CcTvxvUc.js";import"./chartsTools-DRv7rFyH.js";import"./applications-WAjZkOx7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./times-CqUFey1a.js";const be=O({name:"FSMagicField",components:{FSSelectField:le,FSIcon:C,FSSpan:D,FSRow:$},props:{type:{type:Number,required:!1,default:l.TextField},modelValue:{type:String,required:!1,default:null},allowedValues:{type:Array,required:!1,default:()=>[]},useOnlyAllowedValues:{type:Boolean,required:!1,default:!1},meta:{type:Object,required:!1,default:()=>({})},showGroupingAutocomplete:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e,{emit:o}){const{epochToShortTimeFormat:d}=ce(),{$tr:s}=re(),{get:g}=me(),p=y(()=>e.type===l.PlotPerField&&!e.showGroupingAutocomplete),a=y(()=>p.value?pe:g(e.type)),i=y(()=>e.allowedValues.map(t=>({value:t.value,label:t.label||oe(t.value)}))),f=y(()=>{var t;if(e.modelValue==null)return null;switch(e.type){case l.NumberField:case l.DateTimeField:case l.TimeField:return isNaN(parseFloat(e.modelValue))?null:parseFloat(e.modelValue);case l.Switch:return e.modelValue==="true";case l.TimeStepField:return JSON.parse(e.modelValue);case l.PlotPerField:return p.value?((t=JSON.parse(e.modelValue))==null?void 0:t.plotPer)??null:JSON.parse(e.modelValue);default:return e.modelValue}}),oe=t=>{if(t==null)return"";switch(e.type){case l.NumberField:return t.toString();case l.Switch:return t?s("magic-field.true","True"):s("magic-field.false","False");case l.DateTimeField:return d(parseFloat(t));case l.TimeField:return ye(parseFloat(t));case l.TimeStepField:return fe(JSON.parse(t));case l.PlotPerField:return JSON.parse(t).plotPer;default:return t}},ne=t=>{if(t==null){o("update:modelValue",null);return}switch(e.type){case l.NumberField:case l.Switch:case l.DateTimeField:case l.TimeField:o("update:modelValue",t.toString());break;case l.TimeStepField:o("update:modelValue",JSON.stringify(t));break;case l.PlotPerField:o("update:modelValue",JSON.stringify(p.value?{plotPer:t,groupingId:null}:t));break;default:o("update:modelValue",t);break}},ie=y(()=>{switch(e.type){case l.PlotPerField:return p.value?{}:{hidePlotPer:e.meta.showSelector===!1};default:return{}}});return{props:e,MagicFieldType:l,valueToInput:f,bindedProps:ie,items:i,inputToValue:ne,fieldComponent:a}}});function ge(e,o,d,s,g,p){return e.props.useOnlyAllowedValues?(n(),u(le,U({key:1,itemValue:"value",items:e.items,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.$emit("update:modelValue",a))},e.$attrs),de({_:2},[e.props.type===e.MagicFieldType.IconField?{name:"selection",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(n(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(n(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"0"}:void 0,e.props.type===e.MagicFieldType.IconField?{name:"item-label",fn:r(({item:a})=>[c($,{align:"center-center",wrap:!1},{default:r(()=>[a.raw.value?(n(),u(C,{key:0},{default:r(()=>[F(b(a.raw.value),1)]),_:2},1024)):m("",!0),a.raw.value!==a.raw.label?(n(),u(D,{key:1},{default:r(()=>[F(b(a.raw.label),1)]),_:2},1024)):m("",!0)]),_:2},1024)]),key:"1"}:void 0]),1040,["items","modelValue"])):(n(),u(ue(e.fieldComponent),U({key:0,modelValue:e.valueToInput,"onUpdate:modelValue":e.inputToValue},{...e.$attrs,...e.bindedProps}),null,16,["modelValue","onUpdate:modelValue"]))}const M=I(be,[["render",ge]]),_=[{type:l.NumberField,label:"Number field"},{type:l.Switch,label:"Switch"},{type:l.TextField,label:"Text field"},{type:l.DateTimeField,label:"Date time field"},{type:l.IconField,label:"Icon field"},{type:l.TimeField,label:"Time field"},{type:l.TimeStepField,label:"Time step field"},{type:l.PlotPerField,label:"Plot per field"}],ve=O({name:"MagicFieldVariations",setup(){const e=k(_.map(()=>null)),o=k(null);return{fields:_,MagicFieldType:l,plotPerValue:o,values:e}}});function Ve(e,o,d,s,g,p){return n(),u(ae,null,{default:r(()=>[(n(!0),P(h,null,Z(e.fields,(a,i)=>(n(),P(h,{key:a.type},[i>0?(n(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,modelValue:e.values[i],"onUpdate:modelValue":f=>e.values[i]=f},null,8,["label","type","modelValue","onUpdate:modelValue"]),e.values[i]!=null?(n(),u(Fe,{key:1},{default:r(()=>[F(b(e.$tr("ui.examples.stored-value","Stored value: {0}",e.values[i])),1)]),_:2},1024)):m("",!0)],64))),128)),c(B),c(M,{label:e.$tr("ui.examples.plot-per-field-without-selector","Plot per field without selector"),type:e.MagicFieldType.PlotPerField,meta:{showSelector:!1},modelValue:e.plotPerValue,"onUpdate:modelValue":o[0]||(o[0]=a=>e.plotPerValue=a)},null,8,["label","type","modelValue"])]),_:1})}const Se=I(ve,[["render",Ve]]),we=`<template>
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
`,A=[{type:l.NumberField,label:"Number field",allowedValues:[{value:"1",label:"One"},{value:"2",label:"Two"},{value:"3",label:""}]},{type:l.Switch,label:"Switch",allowedValues:[{value:"false",label:"I don't think so"},{value:"true",label:""}]},{type:l.TextField,label:"Text field",allowedValues:[{value:"value a",label:"Label A"},{value:"value b",label:"Label B"},{value:"value c",label:""}]},{type:l.DateTimeField,label:"Date time field",allowedValues:[{value:"1704067200000",label:"First of January 2024"},{value:"567993600000",label:"A long time ago"},{value:"1735689600000",label:""}]},{type:l.IconField,label:"Icon field",allowedValues:[{value:"mdi-account",label:"Account icon"},{value:"mdi-account-circle",label:""}]},{type:l.TimeField,label:"Time field",allowedValues:[{value:"900",label:"Quarter hour"},{value:"1800",label:""},{value:"7200",label:""}]}],Te=O({name:"MagicFieldSelects",setup(){const e=k(A.map(()=>null));return{fields:A,values:e}}});function Pe(e,o,d,s,g,p){return n(),u(ae,null,{default:r(()=>[(n(!0),P(h,null,Z(e.fields,(a,i)=>(n(),P(h,{key:a.type},[i>0?(n(),u(B,{key:0})):m("",!0),c(M,{label:a.label,type:a.type,useOnlyAllowedValues:!0,allowedValues:a.allowedValues,modelValue:e.values[i],"onUpdate:modelValue":f=>e.values[i]=f},null,8,["label","type","allowedValues","modelValue","onUpdate:modelValue"])],64))),128))]),_:1})}const he=I(Te,[["render",Pe]]),Me=`<template>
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
`;se();const{expect:N,fn:te,within:Ne}=__STORYBOOK_MODULE_TEST__,oa={title:"Core/Components/Input fields/MagicField",component:M,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},v={args:{label:"Number field",type:l.NumberField}},V={render:()=>ee(Se),parameters:{controls:{disable:!0},docs:{source:{code:we}}}},S={render:()=>ee(he),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},w={args:{type:l.NumberField,modelValue:"3","onUpdate:modelValue":te()},play:async({canvas:e,userEvent:o,args:d})=>{await o.clear(await e.findByDisplayValue("3")),await N(d["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(d["onUpdate:modelValue"]).toHaveBeenLastCalledWith(null)}},T={args:{type:l.PlotPerField,showGroupingAutocomplete:!1,modelValue:JSON.stringify({plotPer:2,groupingId:null}),"onUpdate:modelValue":te()},play:async({canvas:e,canvasElement:o,userEvent:d,args:s})=>{await d.click(await e.findByRole("combobox")),await d.click(await Ne(o.ownerDocument.body).findByText("Personalized")),await N(s["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await N(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(JSON.stringify({plotPer:6,groupingId:null}))}},na=["Default","Variations","Selects","EmptiedNumberEmitsNull","PlotPerWithoutGrouping"];var E,J,x;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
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
}`,...(X=(Y=T.parameters)==null?void 0:Y.docs)==null?void 0:X.source}}};export{v as Default,w as EmptiedNumberEmitsNull,T as PlotPerWithoutGrouping,S as Selects,V as Variations,na as __namedExportsOrder,oa as default};
