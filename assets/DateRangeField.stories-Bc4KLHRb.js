import{ap as T,ar as Se,r as i,c as h,L as Te,aw as B,aB as Be,b as t,ay as Ce,aL as $e,az as r,m as ke,F as qe,aD as C,aI as H,aJ as Ee,aK as he,am as Ae,ax as U,aE as re,aF as ie,B as Z,s as Ue}from"./iframe-DE0PSNpF.js";import{_ as se}from"./FSDialogSubmit-CoGdx7q8.js";import{_ as $}from"./FSForm-B_CK4I8b.js";import{_ as ue}from"./FSCalendarTwin--SFT6oWJ.js";import{_ as de}from"./FSBaseField-C0jsUpQy.js";import{F as me}from"./FSTextField-CCN-qLav.js";import{_ as g}from"./FSButton-C8y4Fd45.js";import{C as A}from"./useColors-Fl1lmcuN.js";import{u as Ze}from"./useRules-BZhNjTTp.js";import{u as xe}from"./useConfirmEdit-6jlOZbm0.js";import{F as x}from"./FSCol-SFln5q6S.js";import{_ as v}from"./FSDivider-_22DEC3e.js";import{_ as pe}from"./FSRow-4-fufKzE.js";import{D as k}from"./rules-DTgju45E.js";import{_ as ce}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-DWZAwtgT.js";import"./useBreakpoints-C6_F8sBy.js";import"./css-Vx_gdQ6_.js";import"./FSDialog-f-gyeEv0.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./index-MUeCrDeF.js";import"./density-D8tUBPLx.js";import"./FSSelectField-DUf-nPuu.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./useSlots-8z78zF_U.js";import"./VSlideGroup-steRAFu2.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSCheckbox-D7zG8xv_.js";import"./FSIcon-D691SAmY.js";import"./FSSpan-Dc3tA2yx.js";import"./useTextFonts-UiDDq2-4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./FSRadio-B_PkJHwQ.js";import"./VSelect-uoFXS5JY.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VMenu-BeNx_Y0H.js";import"./VLocaleProvider-Bys66CTH.js";import"./VBtn-DKRmqglV.js";import"./position-BY71hR0B.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";const Oe=T({name:"FSDateRangeField",components:{FSBaseField:de,FSDialogSubmit:se,FSForm:$,FSCalendarTwin:ue,FSTextField:me,FSButton:g},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:A.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{validateOn:o,getMessages:d}=Ze(),{epochToShortDateFormat:b}=Se(),c=i(null),l=i(null),f=i(!1),{actualParts:q,actualValue:ge,canSave:be,edit:ve,save:we}=xe({modelValue:()=>e.modelValue,fromValue:n=>({range:n}),toValue:n=>n.range,emit:n=>a("update:modelValue",n)}),De=h(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(n=>b(n)).join(" - ")),O=h(()=>e.rules.map(n=>m=>Array.isArray(m)?m.map(E=>n(E)).find(E=>E!==!0)??!0:n(m))),Re=h(()=>d(e.modelValue,O.value)),Fe=()=>{e.disabled||(f.value=!0)},Ve=()=>{a("update:modelValue",null)},ye=async()=>{var m;const n=await((m=c.value)==null?void 0:m.validate());n!=null&&n.valid&&we()&&(f.value=!1)};return Te(f,n=>{var m;n&&(ve(),(m=c.value)==null||m.resetValidation(),l.value=null)}),{props:e,toShortDateFormat:De,actualParts:q,actualValue:ge,rangeRules:O,canSave:be,formRef:c,validForm:l,validateOn:o,ColorEnum:A,messages:Re,dialog:f,onClick:Fe,onClear:Ve,onSubmit:ye}}});function He(e,a,o,d,b,c){return C(),Be(qe,null,[t(me,ke({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.rangeRules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),Ce({"prepend-inner":r(()=>[H(e.$slots,"prepend-inner",{},()=>[t(g,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[$e(e.$slots,(l,f)=>({name:f,fn:r(q=>[H(e.$slots,f,Ee(he(q)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),t(se,{title:e.props.label,submitButtonColor:e.props.color,disabled:!e.canSave||e.validForm===!1,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=l=>e.dialog=l)},{body:r(()=>[t($,{ref:"formRef",modelValue:e.validForm,"onUpdate:modelValue":a[1]||(a[1]=l=>e.validForm=l)},{default:r(()=>[t(de,{label:e.props.label,required:e.props.required,maxWidth:null,rules:e.rangeRules,validationValue:e.actualValue},{default:r(()=>[t(ue,{color:e.props.color,modelValue:e.actualParts.range,"onUpdate:modelValue":a[0]||(a[0]=l=>e.actualParts.range=l)},null,8,["color","modelValue"])]),_:1},8,["label","required","rules","validationValue"])]),_:1},8,["modelValue"])]),_:1},8,["title","submitButtonColor","disabled","onClick:submitButton","modelValue"])],64)}const p=B(Oe,[["render",He]]),Pe=T({name:"DateRangeFieldVariations",setup(){const e=Ae().setAppTimeZone,a=i(null),o=i([17040672e5,17356032e5]),d=i([17040672e5,17356032e5]);return{ColorEnum:A,setTimeZone:e,value1:a,value2:o,value3:d}}});function Le(e,a,o,d,b,c){return C(),U(x,null,{default:r(()=>[t(pe,null,{default:r(()=>[t(g,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:a[0]||(a[0]=l=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:a[1]||(a[1]=l=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:a[2]||(a[2]=l=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:a[3]||(a[3]=l=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),t(p,{label:e.$tr("ui.examples.date-range-primary-color","Date range, primary color"),modelValue:e.value1,"onUpdate:modelValue":a[4]||(a[4]=l=>e.value1=l)},null,8,["label","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.required-date-range-warning-color-with","Required date range, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":a[5]||(a[5]=l=>e.value2=l)},null,8,["label","description","color","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.disabled-date-range-error-color-with","Disabled date range, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[6]||(a[6]=l=>e.value3=l)},null,8,["label","color","modelValue"])]),_:1})}const Ke=B(Pe,[["render",Le]]),Ne=`<template>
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
`,je=T({name:"DateRangeFieldRules",setup(){const e=i(!1),a=i(null),o=i(null),d=i(null);return{DateRules:k,valid:e,value1:a,value2:o,value3:d}}});function We(e,a,o,d,b,c){return C(),U($,{modelValue:e.valid,"onUpdate:modelValue":a[3]||(a[3]=l=>e.valid=l)},{default:r(()=>[t(x,null,{default:r(()=>[t(pe,null,{default:r(()=>[t(ce,null,{default:r(()=>[re(" Form validity: "+ie(e.valid??"false"),1)]),_:1})]),_:1}),t(v),t(p,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),t(v),t(p,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const Ge=B(je,[["render",We]]),Me=`<template>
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
`,ze=T({name:"DateRangeFieldRulesEachDate",setup(){const e=i([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()]),a=i(null);return{DateRules:k,value:e,valid:a}}});function Ie(e,a,o,d,b,c){return C(),U($,{onSubmit:a[1]||(a[1]=l=>e.valid=l)},{default:r(()=>[t(x,null,{default:r(()=>[t(p,{label:e.$tr("ui.examples.rules-between-2024-01-02-and-2024-01-31","Rules: after 2024-01-02 & before 2024-01-31"),rules:[e.DateRules.min(new Date(2024,0,2).getTime()),e.DateRules.max(new Date(2024,0,31).getTime())],modelValue:e.value,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value=l)},null,8,["label","rules","modelValue"]),t(g,{type:"submit",label:e.$tr("ui.common.submit","Submit")},null,8,["label"]),t(ce,null,{default:r(()=>[re(ie(e.$tr("ui.examples.form-validity","Form validity: {0}",e.valid==null?"not submitted":e.valid.toString())),1)]),_:1})]),_:1})]),_:1})}const Je=B(ze,[["render",Ie]]),Ye=`<template>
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
`;Ue();const{expect:u,fn:fe,screen:s,waitFor:Qe}=__STORYBOOK_MODULE_TEST__,Tl={title:"Shared/Components/Input fields/DateRangeField",component:p,tags:["autodocs"],argTypes:{}},w={args:{label:"Date range"}},D={render:()=>Z(Ke),parameters:{controls:{disable:!0},docs:{source:{code:Ne}}}},R={render:()=>Z(Ge),parameters:{controls:{disable:!0},docs:{source:{code:Me}}}},F={render:()=>Z(Je),parameters:{controls:{disable:!0},docs:{source:{code:Ye}}},play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("button",{name:"Submit"})),await u(await e.findByText("Form validity: true")).toBeVisible()}},V={args:{label:"Date range",modelValue:[new Date(2024,1,1).getTime(),new Date(2024,1,5).getTime()],rules:[k.max(new Date(2024,0,31).getTime(),"Too late")]},play:async({canvas:e})=>{await u(await e.findByText("Too late")).toBeVisible()}},y={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],"onUpdate:modelValue":fe()},play:async({canvas:e,userEvent:a,args:o})=>{await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Today"})),await a.click(await s.findByRole("button",{name:"Cancel"})),await u(o["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Validate"})),await u(o["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},S={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],rules:[k.max(new Date(2024,0,25).getTime(),"Too late")],"onUpdate:modelValue":fe()},play:async({canvas:e,userEvent:a,args:o})=>{await a.click(e.getByRole("textbox")),await a.click(await s.findByRole("button",{name:"Today"})),await u(s.queryByText("Too late")).toBeNull(),await a.click(s.getByRole("button",{name:"Validate"})),await u(await s.findByText("Too late")).toBeVisible(),await u((await s.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull(),await u(o["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(s.getByRole("button",{name:"Cancel"})),await a.click(e.getByRole("textbox")),await Qe(()=>u(s.queryByText("Too late")).toBeNull()),await a.click(await s.findByRole("button",{name:"Validate"})),await u(o["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},Bl=["Default","Variations","Rules","RulesCheckEachDate","RuleMessageShownOnce","CancelKeepsRange","RulesCheckedOnValidate"];var P,L,K;w.parameters={...w.parameters,docs:{...(P=w.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    label: "Date range"
  }
}`,...(K=(L=w.parameters)==null?void 0:L.docs)==null?void 0:K.source}}};var N,j,W;D.parameters={...D.parameters,docs:{...(N=D.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}`,...(W=(j=D.parameters)==null?void 0:j.docs)==null?void 0:W.source}}};var G,M,z;R.parameters={...R.parameters,docs:{...(G=R.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}`,...(z=(M=R.parameters)==null?void 0:M.docs)==null?void 0:z.source}}};var I,J,Y;F.parameters={...F.parameters,docs:{...(I=F.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRulesEachDate),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesEachDateSource } } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByText("Form validity: true")).toBeVisible();
  }
}`,...(Y=(J=F.parameters)==null?void 0:J.docs)==null?void 0:Y.source}}};var Q,X,_;V.parameters={...V.parameters,docs:{...(Q=V.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(oe=(ne=S.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};export{y as CancelKeepsRange,w as Default,V as RuleMessageShownOnce,R as Rules,F as RulesCheckEachDate,S as RulesCheckedOnValidate,D as Variations,Bl as __namedExportsOrder,Tl as default};
