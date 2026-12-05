import{ag as D,r as o,c as V,Q as z,_ as I,ah as S,am as L,b as l,aj as M,aw as Q,ak as n,m as J,F as X,ao as R,at as $,au as Y,av as x,a6 as _,ai as Z,ap as ee,aq as ae,A as h}from"./iframe-CTGJ999y.js";import{_ as U}from"./FSDialogSubmit-BocSl-88.js";import{_ as j}from"./FSCalendarTwin-7MD0Ih15.js";import{F as P}from"./FSTextField-seKhnypE.js";import{_ as m}from"./FSButton-D-Lpw9Qj.js";import{C as F}from"./useColors-DMbWQhWE.js";import{u as re}from"./useRules-CErDn-1w.js";import{u as le}from"./useDateFormat-BI5kR4Zi.js";import{F as O}from"./FSCol-CyzNIZtc.js";import{_ as d}from"./FSDivider-BTo-OxiR.js";import{_ as G}from"./FSRow-CLxBRoty.js";import{D as oe}from"./rules-C9HHJbyX.js";import{_ as ne}from"./FSForm-CNMCdMcU.js";import{_ as te}from"./FSText-DyHD-Cuu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-DyhT_Iqj.js";import"./useBreakpoints-D8HUYyiC.js";import"./css-IlWIxs4w.js";import"./FSDialog-DbvnPVLM.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./anchor-DfzNPNkh.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./transition-tS_9Udhu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./FSSelectField-Cy9BkzD9.js";import"./FSDialogMenu-CsDV6v7V.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./useSlots-Ddz-sUtT.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VIcon-sFfiDdBu.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSpan-DjgYHPTN.js";import"./FSCheckbox-C_wQJrZ5.js";import"./FSIcon-DBs46x4g.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./rounded-D3Z7T7lV.js";import"./index-C1DMMsgz.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./VLocaleProvider-CuxQpCNU.js";import"./VBtn-BfXk30cC.js";import"./position-Bb-wFA7S.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-BrMuWCC_.js";import"./times-CqUFey1a.js";const ie=D({name:"FSDateRangeField",components:{FSDialogSubmit:U,FSCalendarTwin:j,FSTextField:P,FSButton:m},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:F.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{validateOn:t,getMessages:i}=re(),{epochToShortDateFormat:p}=le(),s=o(!1),r=o(e.modelValue),f=V(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(W=>p(W)).join(" - ")),g=V(()=>i(e.modelValue,e.rules,!0)),H=()=>{e.disabled||(s.value=!0)},K=()=>{a("update:modelValue",null),r.value=null},N=()=>{a("update:modelValue",r.value),s.value=!1};return z(()=>e.modelValue,()=>{I.isEqual(r.value,e.modelValue)||(r.value=e.modelValue)}),{props:e,toShortDateFormat:f,actualDateRange:r,validateOn:t,ColorEnum:F,messages:g,dialog:s,onClick:H,onClear:K,onSubmit:N}}});function ue(e,a,t,i,p,s){return R(),L(X,null,[l(P,J({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),M({"prepend-inner":n(()=>[$(e.$slots,"prepend-inner",{},()=>[l(m,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[Q(e.$slots,(r,f)=>({name:f,fn:n(g=>[$(e.$slots,f,Y(x(g)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),l(U,{title:e.props.label,submitButtonColor:e.props.color,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[1]||(a[1]=r=>e.dialog=r)},{body:n(()=>[l(j,{color:e.props.color,modelValue:e.actualDateRange,"onUpdate:modelValue":a[0]||(a[0]=r=>e.actualDateRange=r)},null,8,["color","modelValue"])]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const u=S(ie,[["render",ue]]),se=D({name:"DateRangeFieldVariations",setup(){const e=_().setAppTimeZone,a=o(null),t=o([17040672e5,17356032e5]),i=o([17040672e5,17356032e5]);return{ColorEnum:F,setTimeZone:e,value1:a,value2:t,value3:i}}});function me(e,a,t,i,p,s){return R(),Z(O,null,{default:n(()=>[l(G,null,{default:n(()=>[l(m,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:a[0]||(a[0]=r=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:a[1]||(a[1]=r=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:a[2]||(a[2]=r=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),l(m,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:a[3]||(a[3]=r=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),l(u,{label:e.$tr("ui.examples.date-range-primary-color","Date range, primary color"),modelValue:e.value1,"onUpdate:modelValue":a[4]||(a[4]=r=>e.value1=r)},null,8,["label","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.required-date-range-warning-color-with","Required date range, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":a[5]||(a[5]=r=>e.value2=r)},null,8,["label","description","color","modelValue"]),l(d),l(u,{label:e.$tr("ui.examples.disabled-date-range-error-color-with","Disabled date range, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[6]||(a[6]=r=>e.value3=r)},null,8,["label","color","modelValue"])]),_:1})}const de=S(se,[["render",me]]),pe=`<template>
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
