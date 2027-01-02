import{ai as T,r as i,c as E,K as Se,an as B,as as Te,b as t,ap as Be,aC as Ce,aq as r,m as $e,F as ke,au as C,az as H,aA as qe,aB as he,a8 as Ee,ao as U,av as re,aw as ie,B as Z,s as Ae}from"./iframe-BNPwdpDM.js";import{_ as se}from"./FSDialogSubmit-DgRVeLJ8.js";import{_ as $}from"./FSForm-EuUPriD1.js";import{_ as ue}from"./FSCalendarTwin-CdCNcyaT.js";import{_ as de}from"./FSBaseField-CB9ixHq7.js";import{F as me}from"./FSTextField-DppCt1gR.js";import{_ as g}from"./FSButton-If7Tyrs8.js";import{C as A}from"./useColors-E_Q6oA-h.js";import{u as Ue}from"./useRules-BaEZxeq_.js";import{u as Ze}from"./useDateFormat-BXyvkYEW.js";import{u as xe}from"./useConfirmEdit-CNUK2Q3h.js";import{F as x}from"./FSCol-XFdQJ_Q2.js";import{_ as v}from"./FSDivider-pf6DmaZj.js";import{_ as pe}from"./FSRow-C7DTK866.js";import{D as k}from"./rules-fMR5rpGC.js";import{_ as ce}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-h6KMK7YX.js";import"./useBreakpoints-eb6EQl02.js";import"./css-Cp3D1Kes.js";import"./FSDialog-Bt61dP4G.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./anchor-BBlCQvvs.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./transition-cS2hT4Jz.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./index-u4cVXQkS.js";import"./density-DodmD8N_.js";import"./FSSelectField-C18bD9hR.js";import"./FSDialogMenu-DcGaty50.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./useSlots-CDldhK88.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSToggleSet-BAB2wY5H.js";import"./FSWrapGroup-DFAJC66A.js";import"./FSCheckbox-CnCGcvLm.js";import"./FSIcon-jVq2Stqv.js";import"./FSSpan-BkweY3rZ.js";import"./useTextFonts-DqeYydHx.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./VLabel-BN-VgCSR.js";import"./FSLoader-96bOnEed.js";import"./elevation-BRAlpqDz.js";import"./FSRadio-X065Rjnu.js";import"./VSelect-BMSGdLzZ.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./rounded-BrsMGifT.js";import"./index-Bj9wjnnV.js";import"./VList-1h42_UGl.js";import"./border-DXv5noI3.js";import"./variant-C0YOlNu4.js";import"./VImg-Bfop3LBs.js";import"./VMenu-DE7lflCJ.js";import"./VLocaleProvider-B0S9rKj8.js";import"./VBtn-BzQ9_tZh.js";import"./position-BQ34b7QR.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";const Oe=T({name:"FSDateRangeField",components:{FSBaseField:de,FSDialogSubmit:se,FSForm:$,FSCalendarTwin:ue,FSTextField:me,FSButton:g},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:A.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{validateOn:o,getMessages:d}=Ue(),{epochToShortDateFormat:b}=Ze(),c=i(null),l=i(null),f=i(!1),{actualParts:q,actualValue:ge,canSave:be,edit:ve,save:we}=xe({modelValue:()=>e.modelValue,fromValue:n=>({range:n}),toValue:n=>n.range,emit:n=>a("update:modelValue",n)}),De=E(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(n=>b(n)).join(" - ")),O=E(()=>e.rules.map(n=>m=>Array.isArray(m)?m.map(h=>n(h)).find(h=>h!==!0)??!0:n(m))),Re=E(()=>d(e.modelValue,O.value)),Fe=()=>{e.disabled||(f.value=!0)},Ve=()=>{a("update:modelValue",null)},ye=async()=>{var m;const n=await((m=c.value)==null?void 0:m.validate());n!=null&&n.valid&&we()&&(f.value=!1)};return Se(f,n=>{var m;n&&(ve(),(m=c.value)==null||m.resetValidation(),l.value=null)}),{props:e,toShortDateFormat:De,actualParts:q,actualValue:ge,rangeRules:O,canSave:be,formRef:c,validForm:l,validateOn:o,ColorEnum:A,messages:Re,dialog:f,onClick:Fe,onClear:Ve,onSubmit:ye}}});function He(e,a,o,d,b,c){return C(),Te(ke,null,[t(me,$e({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.rangeRules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),Be({"prepend-inner":r(()=>[H(e.$slots,"prepend-inner",{},()=>[t(g,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[Ce(e.$slots,(l,f)=>({name:f,fn:r(q=>[H(e.$slots,f,qe(he(q)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),t(se,{title:e.props.label,submitButtonColor:e.props.color,disabled:!e.canSave||e.validForm===!1,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=l=>e.dialog=l)},{body:r(()=>[t($,{ref:"formRef",modelValue:e.validForm,"onUpdate:modelValue":a[1]||(a[1]=l=>e.validForm=l)},{default:r(()=>[t(de,{label:e.props.label,required:e.props.required,maxWidth:null,rules:e.rangeRules,validationValue:e.actualValue},{default:r(()=>[t(ue,{color:e.props.color,modelValue:e.actualParts.range,"onUpdate:modelValue":a[0]||(a[0]=l=>e.actualParts.range=l)},null,8,["color","modelValue"])]),_:1},8,["label","required","rules","validationValue"])]),_:1},8,["modelValue"])]),_:1},8,["title","submitButtonColor","disabled","onClick:submitButton","modelValue"])],64)}const p=B(Oe,[["render",He]]),Pe=T({name:"DateRangeFieldVariations",setup(){const e=Ee().setAppTimeZone,a=i(null),o=i([17040672e5,17356032e5]),d=i([17040672e5,17356032e5]);return{ColorEnum:A,setTimeZone:e,value1:a,value2:o,value3:d}}});function Ke(e,a,o,d,b,c){return C(),U(x,null,{default:r(()=>[t(pe,null,{default:r(()=>[t(g,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:a[0]||(a[0]=l=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:a[1]||(a[1]=l=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:a[2]||(a[2]=l=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:a[3]||(a[3]=l=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),t(p,{label:e.$tr("ui.examples.date-range-primary-color","Date range, primary color"),modelValue:e.value1,"onUpdate:modelValue":a[4]||(a[4]=l=>e.value1=l)},null,8,["label","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.required-date-range-warning-color-with","Required date range, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":a[5]||(a[5]=l=>e.value2=l)},null,8,["label","description","color","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.disabled-date-range-error-color-with","Disabled date range, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[6]||(a[6]=l=>e.value3=l)},null,8,["label","color","modelValue"])]),_:1})}const Ne=B(Pe,[["render",Ke]]),je=`<template>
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
`,Le=T({name:"DateRangeFieldRules",setup(){const e=i(!1),a=i(null),o=i(null),d=i(null);return{DateRules:k,valid:e,value1:a,value2:o,value3:d}}});function We(e,a,o,d,b,c){return C(),U($,{modelValue:e.valid,"onUpdate:modelValue":a[3]||(a[3]=l=>e.valid=l)},{default:r(()=>[t(x,null,{default:r(()=>[t(pe,null,{default:r(()=>[t(ce,null,{default:r(()=>[re(" Form validity: "+ie(e.valid??"false"),1)]),_:1})]),_:1}),t(v),t(p,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const Ge=B(Le,[["render",We]]),Me=`<template>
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
`,ze=T({name:"DateRangeFieldRulesEachDate",setup(){const e=i([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()]),a=i(null);return{DateRules:k,value:e,valid:a}}});function Ie(e,a,o,d,b,c){return C(),U($,{onSubmit:a[1]||(a[1]=l=>e.valid=l)},{default:r(()=>[t(x,null,{default:r(()=>[t(p,{label:e.$tr("ui.examples.rules-between-2024-01-02-and-2024-01-31","Rules: after 2024-01-02 & before 2024-01-31"),rules:[e.DateRules.min(new Date(2024,0,2).getTime()),e.DateRules.max(new Date(2024,0,31).getTime())],modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l)},null,8,["label","rules","modelValue"]),t(g,{type:"submit",label:e.$tr("ui.common.submit","Submit")},null,8,["label"]),t(ce,null,{default:r(()=>[re(ie(e.$tr("ui.examples.form-validity","Form validity: {0}",e.valid==null?"not submitted":e.valid.toString())),1)]),_:1})]),_:1})]),_:1})}const Ye=B(ze,[["render",Ie]]),Je=`<template>
  <FSForm
    @submit="valid = $event"
  >
    <FSCol>
      <FSDateRangeField
        :label="$tr('ui.examples.rules-between-2024-01-02-and-2024-01-31', 'Rules: after 2024-01-02 & before 2024-01-31')"
        :rules="[DateRules.min(new Date(2024, 0, 2).getTime()), DateRules.max(new Date(2024, 0, 31).getTime())]"
        v-model="value"
      />
      <FSButton
        type="submit"
        :label="$tr('ui.common.submit', 'Submit')"
      />
      <FSText>
        {{ $tr("ui.examples.form-validity", "Form validity: {0}", valid == null ? "not submitted" : valid.toString()) }}
      </FSText>
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { DateRules } from "@dative-gpi/foundation-shared-components/models";

// Les règles d'une période s'appliquent à chacune de ses dates, dans le formulaire comme sous le champ.
export default defineComponent({
  name: "DateRangeFieldRulesEachDate",
  setup() {
    const value = ref<number[] | null>([new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()]);
    const valid = ref<boolean | null>(null);

    return {
      DateRules,
      value,
      valid
    };
  }
});
<\/script>
`;Ae();const{expect:u,fn:fe,screen:s,waitFor:Qe}=__STORYBOOK_MODULE_TEST__,kl={title:"Shared/Components/Input fields/DateRangeField",component:p,tags:["autodocs"],argTypes:{}},w={args:{label:"Date range"}},D={render:()=>Z(Ne),parameters:{controls:{disable:!0},docs:{source:{code:je}}}},R={render:()=>Z(Ge),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},F={render:()=>Z(Ye),parameters:{controls:{disable:!0},docs:{source:{code:Je}}},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Submit"})),await u(await e.findByText("Form validity: true")).toBeVisible()}},V={args:{label:"Date range",modelValue:[new Date(2024,1,1).getTime(),new Date(2024,1,5).getTime()],rules:[k.max(new Date(2024,0,31).getTime(),"Too late")]},play:async({canvas:e})=>{await u(await e.findByText("Too late")).toBeVisible()}},y={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],"onUpdate:modelValue":fe()},play:async({canvas:e,userEvent:a,args:o})=>{await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Today"})),await a.click(await s.findByRole("button",{name:"Cancel"})),await u(o["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Validate"})),await u(o["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},S={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],rules:[k.max(new Date(2024,0,25).getTime(),"Too late")],"onUpdate:modelValue":fe()},play:async({canvas:e,userEvent:a,args:o})=>{await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Today"})),await u(s.queryByText("Too late")).toBeNull(),await a.click(s.getByRole("button",{name:"Validate"})),await u(await s.findByText("Too late")).toBeVisible(),await u((await s.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull(),await u(o["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(s.getByRole("button",{name:"Cancel"})),await a.click(e.getByRole("textbox")),await Qe(()=>u(s.queryByText("Too late")).toBeNull()),await a.click(await s.findByRole("button",{name:"Validate"})),await u(o["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},ql=["Default","Variations","Rules","RulesCheckEachDate","RuleMessageShownOnce","CancelKeepsRange","RulesCheckedOnValidate"];var P,K,N;w.parameters={...w.parameters,docs:{...(P=w.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: "Date range"
  }
}`,...(N=(K=w.parameters)==null?void 0:K.docs)==null?void 0:N.source}}};var j,L,W;D.parameters={...D.parameters,docs:{...(j=D.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}`,...(W=(L=D.parameters)==null?void 0:L.docs)==null?void 0:W.source}}};var G,M,z;R.parameters={...R.parameters,docs:{...(G=R.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}`,...(z=(M=R.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};var I,Y,J;F.parameters={...F.parameters,docs:{...(I=F.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRulesEachDate),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesEachDateSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByText("Form validity: true")).toBeVisible();
  }
}`,...(J=(Y=F.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};var Q,X,_;V.parameters={...V.parameters,docs:{...(Q=V.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 1, 1).getTime(), new Date(2024, 1, 5).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 31).getTime(), "Too late")]
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText("Too late")).toBeVisible();
  }
}`,...(_=(X=V.parameters)==null?void 0:X.docs)==null?void 0:_.source}}};var ee,ae,le;y.parameters={...y.parameters,docs:{...(ee=y.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()]);
  }
}`,...(le=(ae=y.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var te,ne,oe;S.parameters={...S.parameters,docs:{...(te=S.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    label: "Date range",
    modelValue: [new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()],
    rules: [DateRules.max(new Date(2024, 0, 25).getTime(), "Too late")],
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox"));
    await userEvent.click(await screen.findByRole("button", { name: "Today" }));
    // Rien avant la soumission : le formulaire vérifie ses règles quand on valide.
    await expect(screen.queryByText("Too late")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Validate" }));
    await expect(await screen.findByText("Too late")).toBeVisible();
    // Désactivé tant que la saisie n'est pas valide. Un FSButton désactivé n'a plus le rôle \`button\` : on le cherche par
    // son texte.
    await expect((await screen.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull();
    await expect(args["onUpdate:modelValue"]).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    await userEvent.click(canvas.getByRole("textbox"));
    await waitFor(() => expect(screen.queryByText("Too late")).toBeNull());
    await userEvent.click(await screen.findByRole("button", { name: "Validate" }));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024, 0, 15).getTime(), new Date(2024, 0, 20).getTime()]);
  }
}`,...(oe=(ne=S.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};export{y as CancelKeepsRange,w as Default,V as RuleMessageShownOnce,R as Rules,F as RulesCheckEachDate,S as RulesCheckedOnValidate,D as Variations,ql as __namedExportsOrder,kl as default};
