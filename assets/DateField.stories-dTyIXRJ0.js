import{ac as k,r as i,c as J,Q as X,_ as Y,ah as y,ai as $,ak as o,ao as f,am as x,F as _,b as a,aj as w,at as F,aw as T,au as A,av as E,m as ee,a6 as le,ap as re,aq as ae,A as G}from"./iframe-gJb_tfno.js";import{_ as K}from"./FSDialogMenu-DFPBTODd.js";import C from"./FSTextField-DHo1n3FT.js";import{_ as q}from"./FSCalendar-BKp3SPyr.js";import{_ as t}from"./FSButton-DnvorPLM.js";import{_ as L}from"./FSCard-BptRxQKu.js";import{_ as N}from"./FSMenu-rn-yDUnn.js";import{F as p}from"./FSCol-CRfJNEao.js";import{C as R}from"./useColors-Vs2IEe9j.js";import{u as oe}from"./useDateFormat-DMw78emP.js";import{u as ne}from"./useRules-x0QjY4Q1.js";import{u as ie}from"./useBreakpoints-DqD-EefS.js";import{_ as v}from"./FSDivider-CbuUWkMU.js";import{_ as W}from"./FSRow-INmIKFdh.js";import{D as te}from"./rules-pKW9TL59.js";import{_ as se}from"./FSForm-rMXD_xsn.js";import{_ as ue}from"./FSText-BnJiFy9S.js";import"./preload-helper-Dp1pzeXC.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./anchor-CHd9m5zH.js";import"./color-BISg-wJ0.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./transition-Cn4y-kzG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./FSBaseField-BlPpywY8.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./index-CDgzm9bu.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./VIcon-C4B1HlwY.js";import"./size-DClJ0Y2o.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./intersectionObserver-84nt5_EF.js";import"./rounded-NYfqmRVi.js";import"./index-B3ZgTeAF.js";import"./css-SmRiKhXQ.js";import"./FSRouterLink-CFF_QY12.js";import"./FSIcon-B3gFqD9v.js";import"./VProgressCircular-Cb6PuPBj.js";import"./FSSelectField-DNfRbvv8.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSLoader-DKJYbotu.js";import"./elevation-BemG7pDp.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./VLocaleProvider-PQzDeAnt.js";import"./VBtn-CKpCxvMr.js";import"./position-DE4W2-UM.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./time-CeG25Mfe.js";import"./times-CqUFey1a.js";const de=k({name:"FSDateField",components:{FSDialogMenu:K,FSTextField:C,FSCalendar:q,FSButton:t,FSCard:L,FSMenu:N,FSCol:p},props:{label:{type:String,required:!1,default:null},description:{type:String,required:!1,default:null},modelValue:{type:Number,required:!1,default:null},color:{type:String,required:!1,default:R.Primary},hideHeader:{type:Boolean,required:!1,default:!1},required:{type:Boolean,required:!1,default:!1},rules:{type:Array,required:!1,default:()=>[]},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:l}){const{epochToLongDateFormat:s}=oe(),{validateOn:u,getMessages:b}=ne(),{isExtraSmall:c}=ie(),r=i(!1),m=i(!1),n=i(e.modelValue),g=J(()=>b(e.modelValue,e.rules)),z=()=>{e.disabled||(r.value=!0)},I=()=>{l("update:modelValue",null),n.value=null},Q=()=>{l("update:modelValue",n.value),r.value=!1,m.value=!1};return X(()=>e.modelValue,()=>{Y.isEqual(n.value,e.modelValue)||(n.value=e.modelValue)}),{props:e,isExtraSmall:c,validateOn:u,ColorEnum:R,innerDate:n,messages:g,dialog:r,menu:m,epochToLongDateFormat:s,openMobileOverlay:z,onSubmit:Q,onClear:I}}});function me(e,l,s,u,b,c){return f(),$(p,null,{default:o(()=>[e.isExtraSmall?(f(),x(_,{key:0},[a(C,{class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear,onClick:e.openMobileOverlay},w({"prepend-inner":o(()=>[F(e.$slots,"prepend-inner",{},()=>[a(t,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark,onClick:e.openMobileOverlay},null,8,["disabled","color","onClick"])])]),_:2},[T(e.$slots,(r,m)=>({name:m,fn:o(n=>[F(e.$slots,m,A(E(n)))])}))]),1032,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue","onClick"]),a(K,{modelValue:e.dialog,"onUpdate:modelValue":l[1]||(l[1]=r=>e.dialog=r)},{body:o(()=>[a(p,{width:"hug"},{default:o(()=>[a(q,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":l[0]||(l[0]=r=>e.innerDate=r)},null,8,["color","modelValue"]),a(t,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1},8,["modelValue"])],64)):(f(),$(N,{key:1,"min-width":"300px",closeOnContentClick:!1,modelValue:e.menu&&!e.props.disabled,"onUpdate:modelValue":l[3]||(l[3]=r=>e.menu=r)},{activator:o(({props:r})=>[a(C,ee({class:"fs-date-field",label:e.props.label,description:e.props.description,color:e.props.color,hideHeader:e.props.hideHeader,required:e.props.required,disabled:e.props.disabled,readonly:!0,rules:e.props.rules,messages:e.messages,validateOn:e.validateOn,validationValue:e.props.modelValue,modelValue:e.epochToLongDateFormat(e.props.modelValue),"onUpdate:modelValue":e.onClear},r),w({"prepend-inner":o(()=>[F(e.$slots,"prepend-inner",{},()=>[a(t,{variant:"icon",icon:"mdi-calendar",disabled:e.props.disabled,color:e.ColorEnum.Dark},null,8,["disabled","color"])])]),_:2},[T(e.$slots,(m,n)=>({name:n,fn:o(g=>[F(e.$slots,n,A(E(g)))])}))]),1040,["label","description","color","hideHeader","required","disabled","rules","messages","validateOn","validationValue","modelValue","onUpdate:modelValue"])]),default:o(()=>[a(L,{padding:"8px",elevation:!0,border:!1},{default:o(()=>[a(p,{width:"hug"},{default:o(()=>[a(q,{color:e.props.color,modelValue:e.innerDate,"onUpdate:modelValue":l[2]||(l[2]=r=>e.innerDate=r)},null,8,["color","modelValue"]),a(t,{width:"100%",color:e.props.color,label:e.$tr("ui.common.validate","Validate"),onClick:e.onSubmit},null,8,["color","label","onClick"])]),_:1})]),_:1})]),_:3},8,["modelValue"]))]),_:3})}const d=y(de,[["render",me]]),pe=k({name:"DateFieldVariations",setup(){const e=le().setAppTimeZone,l=i(null),s=i(17012088e5),u=i(17012088e5);return{ColorEnum:R,setTimeZone:e,value1:l,value2:s,value3:u}}});function fe(e,l,s,u,b,c){return f(),$(p,null,{default:o(()=>[a(W,null,{default:o(()=>[a(t,{label:e.$tr("ui.examples.africa-abidjan","Africa/Abidjan"),onClick:l[0]||(l[0]=r=>e.setTimeZone("Africa/Abidjan"))},null,8,["label"]),a(t,{label:e.$tr("ui.examples.europe-paris","Europe/Paris"),onClick:l[1]||(l[1]=r=>e.setTimeZone("Europe/Paris"))},null,8,["label"]),a(t,{label:e.$tr("ui.examples.america-guatemala","America/Guatemala"),onClick:l[2]||(l[2]=r=>e.setTimeZone("America/Guatemala"))},null,8,["label"]),a(t,{label:e.$tr("ui.examples.asia-kamchatka","Asia/Kamchatka"),onClick:l[3]||(l[3]=r=>e.setTimeZone("Asia/Kamchatka"))},null,8,["label"])]),_:1}),a(d,{label:e.$tr("ui.examples.date-primary-color","Date, primary color"),modelValue:e.value1,"onUpdate:modelValue":l[4]||(l[4]=r=>e.value1=r)},null,8,["label","modelValue"]),a(v),a(d,{label:e.$tr("ui.examples.required-date-warning-color-with-description","Required date, warning color, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),color:e.ColorEnum.Warning,required:!0,modelValue:e.value2,"onUpdate:modelValue":l[5]||(l[5]=r=>e.value2=r)},null,8,["label","description","color","modelValue"]),a(v),a(d,{label:e.$tr("ui.examples.disabled-date-error-color-with-description","Disabled date, error color, with description"),color:e.ColorEnum.Error,disabled:!0,modelValue:e.value3,"onUpdate:modelValue":l[6]||(l[6]=r=>e.value3=r)},null,8,["label","color","modelValue"])]),_:1})}const ve=y(pe,[["render",fe]]),be=`<template>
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
    <FSDateField
      :label="$tr('ui.examples.date-primary-color', 'Date, primary color')"
      v-model="value1"
    />
    <FSDivider />
    <FSDateField
      :label="$tr('ui.examples.required-date-warning-color-with-description', 'Required date, warning color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :color="ColorEnum.Warning"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSDateField
      :label="$tr('ui.examples.disabled-date-error-color-with-description', 'Disabled date, error color, with description')"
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
  name: "DateFieldVariations",
  setup() {
    const setTimeZone = useAppTimeZone().setAppTimeZone;
    const value1 = ref<number | null>(null);
    const value2 = ref(1701208800000);
    const value3 = ref(1701208800000);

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
`,ce=k({name:"DateFieldRules",setup(){const e=i(!1),l=i(null),s=i(null),u=i(null);return{DateRules:te,valid:e,value1:l,value2:s,value3:u}}});function Fe(e,l,s,u,b,c){return f(),$(se,{modelValue:e.valid,"onUpdate:modelValue":l[3]||(l[3]=r=>e.valid=r),variant:"standard"},{default:o(()=>[a(p,null,{default:o(()=>[a(W,null,{default:o(()=>[a(ue,null,{default:o(()=>[re(" Form validity: "+ae(e.valid??"false"),1)]),_:1})]),_:1}),a(v),a(d,{label:e.$tr("ui.examples.rules-required","Rules: required"),rules:[e.DateRules.required()],required:!0,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=r=>e.value1=r)},null,8,["label","rules","modelValue"]),a(v),a(d,{label:e.$tr("ui.examples.rules-before-2024-01-31-00","Rules: before 2024-01-31 00:00"),rules:[e.DateRules.max(17067384e5)],required:!0,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=r=>e.value2=r)},null,8,["label","rules","modelValue"]),a(v),a(d,{label:e.$tr("ui.examples.rules-required-before-2024-01-31","Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"),rules:[e.DateRules.required(),e.DateRules.max(17067384e5),e.DateRules.min(17041464e5)],required:!0,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=r=>e.value3=r)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const Ve=y(ce,[["render",Fe]]),De=`<template>
  <FSForm
    v-model="valid"
    variant="standard"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSDateField
        :label="$tr('ui.examples.rules-required', 'Rules: required')"
        :rules="[DateRules.required()]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSDateField
        :label="$tr('ui.examples.rules-before-2024-01-31-00', 'Rules: before 2024-01-31 00:00')"
        :rules="[DateRules.max(1706738400000)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSDateField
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
  name: "DateFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref<number | null>(null);
    const value2 = ref<number | null>(null);
    const value3 = ref<number | null>(null);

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
`,Il={title:"Shared/Components/Input fields/DateField",component:d,tags:["autodocs"],argTypes:{}},V={args:{label:"Date"}},D={render:()=>G(ve),parameters:{controls:{disable:!0},docs:{source:{code:be}}}},S={render:()=>G(Ve),parameters:{controls:{disable:!0},docs:{source:{code:De}}}},Ql=["Default","Variations","Rules"];var h,Z,U;V.parameters={...V.parameters,docs:{...(h=V.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    label: "Date"
  }
}`,...(U=(Z=V.parameters)==null?void 0:Z.docs)==null?void 0:U.source}}};var B,O,M;D.parameters={...D.parameters,docs:{...(B=D.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => h(DateFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldVariationsSource } } }
}`,...(M=(O=D.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};var P,j,H;S.parameters={...S.parameters,docs:{...(P=S.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(DateFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: DateFieldRulesSource } } }
}`,...(H=(j=S.parameters)==null?void 0:j.docs)==null?void 0:H.source}}};export{V as Default,S as Rules,D as Variations,Ql as __namedExportsOrder,Il as default};
