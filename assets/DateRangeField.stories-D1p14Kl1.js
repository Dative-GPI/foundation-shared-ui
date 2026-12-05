import{aa as D,r as o,c as V,Q as z,_ as I,af as S,ak as L,b as l,ah as M,au as Q,ai as n,m as J,F as X,am as R,ar as $,as as Y,at as x,a6 as _,ag as Z,an as ee,ao as ae,A as h}from"./iframe-BZxavCRf.js";import{_ as U}from"./FSDialogSubmit-6muyqH36.js";import{_ as P}from"./FSCalendarTwin-BAL6NUIk.js";import j from"./FSTextField-B51kAfcL.js";import{_ as m}from"./FSButton-DNCgQfvQ.js";import{C as F}from"./useColors-BLLxtA7t.js";import{u as re}from"./useRules-CFsXxy-b.js";import{u as le}from"./useDateFormat-DM76L96c.js";import{F as O}from"./FSCol-CUsSAbns.js";import{_ as d}from"./FSDivider-DLVJX_67.js";import{_ as G}from"./FSRow-CY84yEQi.js";import{D as oe}from"./rules-Blg9OPl_.js";import{_ as ne}from"./FSForm-BzmfdjkY.js";import{_ as te}from"./FSText-BAeVnxsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-CbXTwfjp.js";import"./useBreakpoints-Tne4Lq1B.js";import"./css-E5CjE1ac.js";import"./FSDialog-cF2QGMuc.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./VProgressCircular-DTs9W1xD.js";import"./color-C9_cIWFp.js";import"./intersectionObserver-CbNC3_ba.js";import"./size-NRX1d6RP.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./easing-DY7PVvcf.js";import"./anchor-DdgIBpXv.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./transition-xNGgt7aB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DwrF_5fr.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./FSSelectField-6yl7WzLm.js";import"./FSDialogMenu-C2XmKTzX.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./useSlots-DsjYBm-Z.js";import"./VSlideGroup-YBkeJ-PR.js";import"./index-CiE2Z3PH.js";import"./group-CKOpnvAN.js";import"./VIcon-BI2tm2Vi.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./VInput-JVfkYZK0.js";import"./density-D5kwS2sX.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSpan-BCBhT3KO.js";import"./FSCheckbox-D2V0bl9_.js";import"./FSIcon-BcAJg67h.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./rounded-DOIC99Ya.js";import"./index-BBa1aQ21.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./VLocaleProvider-CzhItKUR.js";import"./VBtn-oByymuGr.js";import"./position-Cl-R8QNS.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-lfDLY22d.js";import"./times-CqUFey1a.js";const ie=D({name:"FSDateRangeField",components:{FSDialogSubmit:U,FSCalendarTwin:P,FSTextField:j,FSButton:m},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:F.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{validateOn:t,getMessages:i}=re(),{epochToShortDateFormat:p}=le(),s=o(!1),r=o(e.modelValue),f=V(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(W=>p(W)).join(" - ")),g=V(()=>i(e.modelValue,e.rules,!0)),H=()=>{e.disabled||(s.value=!0)},K=()=>{a("update:modelValue",null),r.value=null},N=()=>{a("update:modelValue",r.value),s.value=!1};return z(()=>e.modelValue,()=>{I.isEqual(r.value,e.modelValue)||(r.value=e.modelValue)}),{props:e,toShortDateFormat:f,innerDateRange:r,validateOn:t,ColorEnum:F,messages:g,dialog:s,onClick:H,onClear:K,onSubmit:N}}});function ue(e,a,t,i,p,s){return R(),L(X,null,[l(j,J({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),M({"prepend-inner":n(()=>[$(e.$slots,"prepend-inner",{},()=>[l(m,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[Q(e.$slots,(r,f)=>({name:f,fn:n(g=>[$(e.$slots,f,Y(x(g)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),l(U,{title:e.props.label,submitButtonColor:e.props.color,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:n(()=>[l(P,{color:e.props.color,modelValue:e.innerDateRange,"onUpdate:modelValue":a[0]||(a[0]=r=>e.innerDateRange=r)},null,8,["color","modelValue"])]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const u=S(ie,[["render",ue]]),se=D({name:"DateRangeFieldVariations",setup(){const e=_().setAppTimeZone,a=o(null),t=o([17040672e5,17356032e5]),i=o([17040672e5,17356032e5]);return{ColorEnum:F,setTimeZone:e,value1:a,value2:t,value3:i}}});function me(e,a,t,i,p,s){return R(),Z(O,null,{default:n(()=>[l(G,null,{default:n(()=>[l(m,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:a[0]||(a[0]=r=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:a[1]||(a[1]=r=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:a[2]||(a[2]=r=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:a[3]||(a[3]=r=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),l(u,{label:e.$tr("ui.examples.date-range-primary-color","Date range, primary color"),modelValue:e.value1,"onUpdate:modelValue":a[4]||(a[4]=r=>e.value1=r)},null,8,["label","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.required-date-range-warning-color-with","Required date range, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":a[5]||(a[5]=r=>e.value2=r)},null,8,["label","description","color","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.disabled-date-range-error-color-with","Disabled date range, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[6]||(a[6]=r=>e.value3=r)},null,8,["label","color","modelValue"])]),_:1})}const de=S(se,[["render",me]]),pe=`<template>
  <FSCol>
    <FSRow>
      <FSButton
        :label="$tr('ui.examples.africa-abidjan', 'Africa/Abidjan')"
        @click="setTimeZone('Africa/Abidjan')"
      />
      <FSButton
        :label="$tr('ui.examples.europe-paris', 'Europe/Paris')"
        @click="setTimeZone('Europe/Paris')"
      />
      <FSButton
        :label="$tr('ui.examples.america-guatemala', 'America/Guatemala')"
        @click="setTimeZone('America/Guatemala')"
      />
      <FSButton
        :label="$tr('ui.examples.asia-kamchatka', 'Asia/Kamchatka')"
        @click="setTimeZone('Asia/Kamchatka')"
      />
    </FSRow>
    <FSDateRangeField
      :label="$tr('ui.examples.date-range-primary-color', 'Date range, primary color')"
      v-model="value1"
    />
    <FSDivider />
    <FSDateRangeField
      :label="$tr('ui.examples.required-date-range-warning-color-with', 'Required date range, warning color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :color="ColorEnum.Warning"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSDateRangeField
      :label="$tr('ui.examples.disabled-date-range-error-color-with', 'Disabled date range, error color, with description')"
      :color="ColorEnum.Error"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";
import { useAppTimeZone } from "@dative-gpi/foundation-shared-services/composables";

export default defineComponent({
  name: "DateRangeFieldVariations",
  setup() {
    const setTimeZone = useAppTimeZone().setAppTimeZone;
    const value1 = ref<number[] | null>(null);
    const value2 = ref([1704067200000, 1735603200000]);
    const value3 = ref([1704067200000, 1735603200000]);

    return {
      ColorEnum,
      setTimeZone,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,fe=D({name:"DateRangeFieldRules",setup(){const e=o(!1),a=o(null),t=o(null),i=o(null);return{DateRules:oe,valid:e,value1:a,value2:t,value3:i}}});function ce(e,a,t,i,p,s){return R(),Z(ne,{modelValue:e.valid,"onUpdate:modelValue":a[3]||(a[3]=r=>e.valid=r)},{default:n(()=>[l(O,null,{default:n(()=>[l(G,null,{default:n(()=>[l(te,null,{default:n(()=>[ee(" Form validity: "+ae(e.valid??"false"),1)]),_:1})]),_:1}),l(d),l(u,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=r=>e.value1=r)},null,8,["label","rules","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=r=>e.value2=r)},null,8,["label","rules","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=r=>e.value3=r)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const be=S(fe,[["render",ce]]),ve=`<template>
  <FSForm
    v-model="valid"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSDateRangeField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[DateRules.required()]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSDateRangeField
        :label="$tr('ui.examples.rules-before-2024-01-31-00', 'Rules: before 2024-01-31 00:00')"
        :rules="[DateRules.max(1706738400000)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSDateRangeField
        :label="$tr('ui.examples.rules-required-before-2024-01-31', 'Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00')"
        :rules="[DateRules.required(), DateRules.max(1706738400000), DateRules.min(1704146400000)]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DateRangeFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<number[] | null>(null);
    const value2 = ref<number[] | null>(null);
    const value3 = ref<number[] | null>(null);

    return {
      DateRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Ia={title:"Shared/Components/Input fields/DateRangeField",component:u,tags:["autodocs"],argTypes:{}},c={args:{label:"Date range"}},b={render:()=>h(de),parameters:{controls:{disable:!0},docs:{source:{code:pe}}}},v={render:()=>h(be),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},La=["Default","Variations","Rules"];var q,C,k;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    label: "Date range"
  }
}`,...(k=(C=c.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};var A,T,y;b.parameters={...b.parameters,docs:{...(A=b.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}`,...(y=(T=b.parameters)==null?void 0:T.docs)==null?void 0:y.source}}};var w,E,B;v.parameters={...v.parameters,docs:{...(w=v.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}`,...(B=(E=v.parameters)==null?void 0:E.docs)==null?void 0:B.source}}};export{c as Default,v as Rules,b as Variations,La as __namedExportsOrder,Ia as default};
