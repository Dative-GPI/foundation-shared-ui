import{ag as C,r as s,c as B,R as ce,ah as k,am as fe,b as t,aj as ge,aw as be,ak as i,m as ve,F as we,ao as q,at as U,au as Ve,av as Re,a7 as Fe,ai as z,ap as De,aq as Se,B as I,s as ye}from"./iframe-DbScePhi.js";import{_ as Y}from"./FSDialogSubmit-DF1P1_4t.js";import{_ as $}from"./FSForm-5COpHD18.js";import{_ as J}from"./FSCalendarTwin-BYr7fqb3.js";import{_ as Q}from"./FSBaseField-DzYnv8zZ.js";import{F as X}from"./FSTextField-DAhXrncv.js";import{_ as g}from"./FSButton-NYV3j1zR.js";import{C as T}from"./useColors-DZetX1di.js";import{u as Be}from"./useRules-Cw6e8bKE.js";import{u as Te}from"./useDateFormat-Dndz8Bor.js";import{u as Ce}from"./useConfirmEdit-CDqm7Kl9.js";import{F as _}from"./FSCol-CKZq2EvR.js";import{_ as b}from"./FSDivider-0BHQj8cp.js";import{_ as ee}from"./FSRow-KxCttluq.js";import{D as ae}from"./rules-Bf0pp-qp.js";import{_ as ke}from"./FSText-DzRySWY-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-B6BfkPSn.js";import"./useBreakpoints-CRuIxWVI.js";import"./css-DFC7C-8P.js";import"./FSDialog-CUnJcWj_.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./VProgressCircular-CAc1zZbz.js";import"./color-C3mQ4Jzq.js";import"./intersectionObserver-ze4CBjuC.js";import"./size-Dkp-BpgF.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./index-BdAzZl9u.js";import"./density-DMBPOIZc.js";import"./FSSelectField-DiR200h-.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./useSlots-B0rU1NU8.js";import"./VSlideGroup-D93dHD5J.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSCheckbox-BSVS-zvf.js";import"./FSIcon-wxqPtTHy.js";import"./FSSpan-BessVZtE.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./FSRadio-CElRSnBQ.js";import"./VSelect-DzmVQVhG.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./rounded-lfFEd5Ga.js";import"./index-BZ2Mj75K.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VMenu-WJAo7GY6.js";import"./VLocaleProvider-8YjQinGJ.js";import"./VBtn-BKDzlutA.js";import"./position-51JjL6OW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-DEkBnwBe.js";import"./times-CqUFey1a.js";const qe=C({name:"FSDateRangeField",components:{FSBaseField:Q,FSDialogSubmit:Y,FSForm:$,FSCalendarTwin:J,FSTextField:X,FSButton:g},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Array,required:!1,default:null},color:{type:String,required:!1,default:T.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:a}){const{validateOn:n,getMessages:u}=Be(),{epochToShortDateFormat:v}=Te(),f=s(null),l=s(null),m=s(!1),{actualParts:S,actualValue:te,canSave:oe,edit:ne,save:re}=Ce({modelValue:()=>e.modelValue,fromValue:o=>({range:o}),toValue:o=>o.range,emit:o=>a("update:modelValue",o)}),ie=B(()=>e.rules.map(o=>p=>(p??[]).map(y=>o(y)).find(y=>y!==!0)??!0)),se=B(()=>!e.modelValue||!Array.isArray(e.modelValue)||!e.modelValue.length?"":e.modelValue.map(o=>v(o)).join(" - ")),ue=B(()=>u(e.modelValue,e.rules,!0)),de=()=>{e.disabled||(m.value=!0)},me=()=>{a("update:modelValue",null)},pe=async()=>{var p;const o=await((p=f.value)==null?void 0:p.validate());o!=null&&o.valid&&re()&&(m.value=!1)};return ce(m,o=>{var p;o&&(ne(),(p=f.value)==null||p.resetValidation(),l.value=null)}),{props:e,toShortDateFormat:se,actualParts:S,actualValue:te,rangeRules:ie,canSave:oe,formRef:f,validForm:l,validateOn:n,ColorEnum:T,messages:ue,dialog:m,onClick:de,onClear:me,onSubmit:pe}}});function $e(e,a,n,u,v,f){return q(),fe(we,null,[t(X,ve({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.toShortDateFormat,onClick:e.onClick,"onUpdate:modelValue":e.onClear},e.$attrs),ge({"prepend-inner":i(()=>[U(e.$slots,"prepend-inner",{},()=>[t(g,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[be(e.$slots,(l,m)=>({name:m,fn:i(S=>[U(e.$slots,m,Ve(Re(S)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onClick","onUpdate:modelValue"]),t(Y,{title:e.props.label,submitButtonColor:e.props.color,disabled:!e.canSave||e.validForm===!1,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=l=>e.dialog=l)},{body:i(()=>[t($,{ref:"formRef",modelValue:e.validForm,"onUpdate:modelValue":a[1]||(a[1]=l=>e.validForm=l)},{default:i(()=>[t(Q,{label:e.props.label,required:e.props.required,maxWidth:null,rules:e.rangeRules,validationValue:e.actualValue},{default:i(()=>[t(J,{color:e.props.color,modelValue:e.actualParts.range,"onUpdate:modelValue":a[0]||(a[0]=l=>e.actualParts.range=l)},null,8,["color","modelValue"])]),_:1},8,["label","required","rules","validationValue"])]),_:1},8,["modelValue"])]),_:1},8,["title","submitButtonColor","disabled","onClick:submitButton","modelValue"])],64)}const c=k(qe,[["render",$e]]),Ue=C({name:"DateRangeFieldVariations",setup(){const e=Fe().setAppTimeZone,a=s(null),n=s([17040672e5,17356032e5]),u=s([17040672e5,17356032e5]);return{ColorEnum:T,setTimeZone:e,value1:a,value2:n,value3:u}}});function Ae(e,a,n,u,v,f){return q(),z(_,null,{default:i(()=>[t(ee,null,{default:i(()=>[t(g,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:a[0]||(a[0]=l=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:a[1]||(a[1]=l=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:a[2]||(a[2]=l=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),t(g,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:a[3]||(a[3]=l=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),t(c,{label:e.$tr("ui.examples.date-range-primary-color","Date range, primary color"),modelValue:e.value1,"onUpdate:modelValue":a[4]||(a[4]=l=>e.value1=l)},null,8,["label","modelValue"]),t(b),t(c,{label:e.$tr("ui.examples.required-date-range-warning-color-with","Required date range, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":a[5]||(a[5]=l=>e.value2=l)},null,8,["label","description","color","modelValue"]),t(b),t(c,{label:e.$tr("ui.examples.disabled-date-range-error-color-with","Disabled date range, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[6]||(a[6]=l=>e.value3=l)},null,8,["label","color","modelValue"])]),_:1})}const Ee=k(Ue,[["render",Ae]]),he=`<template>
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
`,Ze=C({name:"DateRangeFieldRules",setup(){const e=s(!1),a=s(null),n=s(null),u=s(null);return{DateRules:ae,valid:e,value1:a,value2:n,value3:u}}});function He(e,a,n,u,v,f){return q(),z($,{modelValue:e.valid,"onUpdate:modelValue":a[3]||(a[3]=l=>e.valid=l)},{default:i(()=>[t(_,null,{default:i(()=>[t(ee,null,{default:i(()=>[t(ke,null,{default:i(()=>[De(" Form validity: "+Se(e.valid??"false"),1)]),_:1})]),_:1}),t(b),t(c,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=l=>e.value1=l)},null,8,["label","rules","modelValue"]),t(b),t(c,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=l=>e.value2=l)},null,8,["label","rules","modelValue"]),t(b),t(c,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=l=>e.value3=l)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const Oe=k(Ze,[["render",He]]),Pe=`<template>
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
`;ye();const{expect:d,fn:le,screen:r,waitFor:je}=__STORYBOOK_MODULE_TEST__,gl={title:"Shared/Components/Input fields/DateRangeField",component:c,tags:["autodocs"],argTypes:{}},w={args:{label:"Date range"}},V={render:()=>I(Ee),parameters:{controls:{disable:!0},docs:{source:{code:he}}}},R={render:()=>I(Oe),parameters:{controls:{disable:!0},docs:{source:{code:Pe}}}},F={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],"onUpdate:modelValue":le()},play:async({canvas:e,userEvent:a,args:n})=>{await a.click(e.getByRole("textbox")),await a.click(await r.findByRole("button",{name:"Today"})),await a.click(await r.findByRole("button",{name:"Cancel"})),await d(n["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(e.getByRole("textbox")),await a.click(await r.findByRole("button",{name:"Validate"})),await d(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},D={args:{label:"Date range",modelValue:[new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()],rules:[ae.max(new Date(2024,0,25).getTime(),"Too late")],"onUpdate:modelValue":le()},play:async({canvas:e,userEvent:a,args:n})=>{await a.click(e.getByRole("textbox")),await a.click(await r.findByRole("button",{name:"Today"})),await d(r.queryByText("Too late")).toBeNull(),await a.click(r.getByRole("button",{name:"Validate"})),await d(await r.findByText("Too late")).toBeVisible(),await d((await r.findByText("Validate")).closest(".fs-card-disabled")).not.toBeNull(),await d(n["onUpdate:modelValue"]).not.toHaveBeenCalled(),await a.click(r.getByRole("button",{name:"Cancel"})),await a.click(e.getByRole("textbox")),await je(()=>d(r.queryByText("Too late")).toBeNull()),await a.click(await r.findByRole("button",{name:"Validate"})),await d(n["onUpdate:modelValue"]).toHaveBeenLastCalledWith([new Date(2024,0,15).getTime(),new Date(2024,0,20).getTime()])}},bl=["Default","Variations","Rules","CancelKeepsRange","RulesCheckedOnValidate"];var A,E,h;w.parameters={...w.parameters,docs:{...(A=w.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    label: "Date range"
  }
}`,...(h=(E=w.parameters)==null?void 0:E.docs)==null?void 0:h.source}}};var Z,H,O;V.parameters={...V.parameters,docs:{...(Z=V.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldVariationsSource } } }
}`,...(O=(H=V.parameters)==null?void 0:H.docs)==null?void 0:O.source}}};var P,j,N;R.parameters={...R.parameters,docs:{...(P=R.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(DateRangeFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateRangeFieldRulesSource } } }
}`,...(N=(j=R.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};var K,W,L;F.parameters={...F.parameters,docs:{...(K=F.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(L=(W=F.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var x,G,M;D.parameters={...D.parameters,docs:{...(x=D.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(M=(G=D.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};export{F as CancelKeepsRange,w as Default,R as Rules,D as RulesCheckedOnValidate,V as Variations,bl as __namedExportsOrder,gl as default};
