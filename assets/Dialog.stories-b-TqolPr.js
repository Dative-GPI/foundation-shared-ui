import{ai as c,r as a,an as F,au as d,ao as m,aq as t,b as n,as as z,F as K,aC as O,av as B,aw as k,V as Ie,c as V,K as Je,az as S,at as w,m as j,ap as Le,aA as Pe,aB as Ee,B as y}from"./iframe-BZsqeLBb.js";import{a as Qe,b as Xe}from"./properties-BMq2UD_t.js";import{F as C,a as Ye}from"./FSDialog-BDGLKYtN.js";import{C as b}from"./useColors-DeJ_VLVt.js";import{_ as f}from"./FSButton-2XzYpCLq.js";import{F as g}from"./FSCol-8MuK0pJp.js";import{_ as Ze}from"./FSDialogSubmit-BF2dTSED.js";import{_ as T}from"./FSSpan-DTzyEGSz.js";import{T as G}from"./rules-B4RtoUUa.js";import{_ as q}from"./FSFadeOut-B8tReZZ5.js";import{_ as J}from"./FSForm-DBSnBOCa.js";import{_ as v}from"./FSRow-vPS4VLa_.js";import{u as Ue}from"./useBreakpoints-Bqv-NghI.js";import{F as D}from"./FSTextField-Bt2jfAa6.js";import{F as Me}from"./FSTranslateField-DWlTQV4M.js";import{_ as Ne}from"./FSPagination-Cw1a-Wps.js";import{_ as Ae,a as He}from"./FSTab-JG-CwxZY.js";import{_ as le}from"./FSIcon-DWZ01_in.js";import{_ as We}from"./FSWindow-DwfGz6tJ.js";import{D as xe,b as _e,_ as el}from"./FSCard-CncrDUIk.js";import{_ as ee}from"./FSDialogRemove-DKMyU41X.js";import{_ as ll}from"./FSChip-BTfiKRa_.js";import{_ as oe}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BAeeQ7f6.js";import"./VDialog-CGUDAFSk.js";import"./VOverlay-BLFFqAKd.js";import"./easing-DY7PVvcf.js";import"./anchor-Pf-q7_ka.js";import"./color-BCnpn5Lp.js";import"./lazy-D8nbuEIK.js";import"./router-B8xzW6ez.js";import"./scopeId-i-ue5r_r.js";import"./transition-C0CBrYGi.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7uW1tzuc.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSRouterLink-CMJTjIuI.js";import"./attrs-MHE5gvkP.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYsAyulJ.js";import"./startOfDay-C4pDH4rb.js";import"./VInput-BjY9aN0e.js";import"./VIcon-Ca1xMDHy.js";import"./index-CcIoK1Hz.js";import"./density-C-i1mD14.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./rounded-CFzkBKl-.js";import"./index-CZwCX5d2.js";import"./useConfirmEdit-BGCL02yl.js";import"./props-CkbQL5BV.js";import"./VWindowItem-DlfXKA8X.js";import"./group-Demk1ZbX.js";import"./VBtn-USpZVull.js";import"./border-BlNtXuF2.js";import"./elevation-Bw2bGvmO.js";import"./variant-C0drAuqY.js";import"./position-ot15ofnr.js";import"./index-vtpbm-lE.js";import"./VSlideGroup-3QKz2dsJ.js";const ol=c({name:"DialogSubmit",setup(){const e=a(!1);return{ColorEnum:b,dialogOpen:e}}});function nl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-submit","Dialog submit"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(Ze,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[1]||(l[1]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.form-1","Form 1"),showCancelButton:!0,showSubmitButton:!0},{body:t(()=>[(d(),z(K,null,O(100,o=>n(T,{key:o},{default:t(()=>[B(k(e.$tr("ui.examples.this-is-a-submit-dialog","This is a submit dialog")),1)]),_:1})),64))]),_:1},8,["modelValue","title"])]),_:1})}const tl=F(ol,[["render",nl]]),al=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-submit', 'Dialog submit')"
      @click="dialogOpen = true"
    />
    <FSDialogSubmit
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :showCancelButton="true"
      :showSubmitButton="true"
    >
      <template
        #body
      >
        <FSSpan
          v-for="i in 100"
          :key="i"
        >
          {{ $tr("ui.examples.this-is-a-submit-dialog", "This is a submit dialog") }}
        </FSSpan>
      </template>
    </FSDialogSubmit>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogSubmit",
  setup() {
    const dialogOpen = ref(false);

    return {
      ColorEnum,
      dialogOpen
    };
  }
});
<\/script>
`,rl=c({name:"DialogForm",setup(){const e=a(!1),l=a("");return{ColorEnum:b,TextRules:G,dialogOpen:e,label:l}}}),il=c({name:"FSDialogFormBody",components:{FSFadeOut:q,FSButton:f,FSForm:J,FSCol:g,FSRow:v},props:{variant:{type:String,required:!1,default:"submit"},subtitle:{type:String,required:!1,default:null},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:b.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:b.Primary},validateButtonPrependIcon:{type:String,required:!1,default:null},validateButtonLabel:{type:String,required:!1,default:null},validateButtonAppendIcon:{type:String,required:!1,default:null},validateButtonVariant:{type:String,required:!1,default:"standard"},validateButtonColor:{type:String,required:!1,default:b.Light},validation:{type:Boolean,required:!1,default:!1},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1}},emits:["click:cancelButton","click:submitButton","click:validateButton","update:isValidForm"],setup(e,{emit:l}){const{isMobileSized:r}=Ue(),{$tr:i}=Ie(),s=a(null),u=a(null),o=V(()=>`calc(100vh - 42px - ${48+(r.value?24:32)+24+(e.subtitle?(r.value?16:20)+8:0)+(r.value?36:40)+24}px)`),p=V(()=>e.cancelButtonLabel??i("ui.common.cancel","Cancel")),$=V(()=>e.submitButtonLabel??i("ui.common.submit","Submit")),X=V(()=>e.validateButtonLabel??i("ui.common.validate","Validate")),Y=()=>{s.value&&s.value.resetValidation()},Z=async()=>{if(s.value)return await s.value.validate()},x=()=>{u.value&&l("click:submitButton")},_=()=>{l("click:validateButton")};return Je(()=>u.value,()=>{l("update:isValidForm",u.value)},{immediate:!0}),{props:e,resetFormValidation:Y,validateLabel:X,validateForm:Z,isValidForm:u,cancelLabel:p,submitLabel:$,onValidate:_,ColorEnum:b,maxHeight:o,onSubmit:x,formRef:s}}});function ul(e,l,r,i,s,u){return e.props.validation?(d(),m(g,{key:1,gap:"24px"},{default:t(()=>[n(q,{maxHeight:e.maxHeight},{default:t(()=>[S(e.$slots,"validation")]),_:3},8,["maxHeight"]),n(v,null,{default:t(()=>[S(e.$slots,"left-footer"),n(v,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:t(()=>[n(f,{prependIcon:e.props.validateButtonPrependIcon,appendIcon:e.props.validateButtonAppendIcon,variant:e.props.validateButtonVariant,color:e.props.validateButtonColor,label:e.validateLabel,onClick:e.onValidate},null,8,["prependIcon","appendIcon","variant","color","label","onClick"])]),_:1})]),_:3})]),_:3})):(d(),m(J,{key:0,ref:"formRef",variant:e.props.variant,onSubmit:e.onSubmit,modelValue:e.isValidForm,"onUpdate:modelValue":l[1]||(l[1]=o=>e.isValidForm=o)},{default:t(()=>[n(g,{gap:"24px"},{default:t(()=>[n(q,{maxHeight:e.maxHeight},{default:t(()=>[S(e.$slots,"body")]),_:3},8,["maxHeight"]),n(v,null,{default:t(()=>[S(e.$slots,"left-footer"),e.props.showCancelButton||e.props.showSubmitButton?(d(),m(v,{key:0,class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:t(()=>[e.props.showCancelButton?(d(),m(f,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.cancelLabel,onClick:l[0]||(l[0]=()=>e.$emit("click:cancelButton",!1))},null,8,["prependIcon","appendIcon","variant","color","label"])):w("",!0),e.props.showSubmitButton?(d(),m(f,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,variant:e.props.submitButtonVariant,color:e.props.submitButtonColor,disabled:e.props.disabled,label:e.submitLabel,load:e.props.load},null,8,["prependIcon","appendIcon","variant","color","disabled","label","load"])):w("",!0)]),_:1})):w("",!0)]),_:3})]),_:3})]),_:3},8,["variant","onSubmit","modelValue"]))}const ze=F(il,[["render",ul]]),sl=c({name:"FSDialogForm",components:{FSDialogFormBody:ze,FSDialog:C},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},modelValue:{type:Boolean,required:!1,default:!1},validation:{type:Boolean,required:!1,default:!1},width:{type:[Array,String,Number],required:!1,default:"auto"}},emits:["update:modelValue","click:validateButton","click:submitButton"],setup(e,{emit:l}){const r=a(null),i=a(!1);return{props:e,resetFormValidation:()=>{r.value&&r.value.resetFormValidation()},validateForm:async()=>{if(r.value)return await r.value.validateForm()},isValidForm:i,onValidate:()=>{l("click:validateButton"),l("update:modelValue",!1)},bodyRef:r,onClose:()=>{e.validation&&l("click:validateButton"),l("update:modelValue",!1)}}}});function dl(e,l,r,i,s,u){return d(),m(C,j({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onClose},e.$attrs),{body:t(()=>[n(ze,j({ref:"bodyRef"},e.$attrs,{subtitle:e.props.subtitle,validation:e.props.validation,"onClick:cancelButton":l[0]||(l[0]=o=>e.$emit("update:modelValue",!1)),"onClick:submitButton":l[1]||(l[1]=o=>e.$emit("click:submitButton")),"onClick:validateButton":e.onValidate,"onUpdate:isValidForm":l[2]||(l[2]=o=>e.isValidForm=o)}),Le({_:2},[O(e.$slots,(o,p)=>({name:p,fn:t($=>[S(e.$slots,p,Pe(Ee($)))])}))]),1040,["subtitle","validation","onClick:validateButton"])]),_:3},16,["subtitle","title","width","modelValue","onUpdate:modelValue"])}const Q=F(sl,[["render",dl]]);function ml(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-form","Dialog form"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(Q,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[2]||(l[2]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.form-1","Form 1"),subtitle:e.$tr("ui.examples.fill-the-form","Fill the form"),"onClick:submitButton":l[3]||(l[3]=o=>e.dialogOpen=!1)},{body:t(()=>[n(D,{label:e.$tr("ui.examples.label","Label"),required:!0,rules:[e.TextRules.required()],modelValue:e.label,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label=o)},null,8,["label","rules","modelValue"])]),_:1},8,["modelValue","title","subtitle"])]),_:1})}const pl=F(rl,[["render",ml]]),fl=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-form', 'Dialog form')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :subtitle="$tr('ui.examples.fill-the-form', 'Fill the form')"
      @click:submitButton="dialogOpen = false"
    >
      <template
        #body
      >
        <FSTextField
          :label="$tr('ui.examples.label', 'Label')"
          :required="true"
          :rules="[TextRules.required()]"
          v-model="label"
        />
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogForm",
  setup() {
    const dialogOpen = ref(false);
    const label = ref("");

    return {
      ColorEnum,
      TextRules,
      dialogOpen,
      label
    };
  }
});
<\/script>
`,bl=c({name:"DialogFormWithValidation",setup(){const e=a(!1),l=a(!1),r=a("");return{ColorEnum:b,TextRules:G,dialogOpen:e,label:r,validation:l}}});function gl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-form-with-validation","Dialog form with validation"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(Q,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[2]||(l[2]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.form-with-validation","Form with validation"),subtitle:e.$tr("ui.examples.fill-the-form","Fill the form"),validation:e.validation,"onClick:submitButton":l[3]||(l[3]=o=>e.validation=!0),"onClick:validateButton":l[4]||(l[4]=()=>{e.validation=!1,e.dialogOpen=!1})},{body:t(()=>[n(D,{label:e.$tr("ui.examples.label","Label"),required:!0,rules:[e.TextRules.required()],modelValue:e.label,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label=o)},null,8,["label","rules","modelValue"])]),validation:t(()=>[n(T,{color:e.ColorEnum.Success},{default:t(()=>[B(k(e.$tr("ui.examples.validation-done-you-may-close-this","Validation done, you may close this dialog")),1)]),_:1},8,["color"])]),_:1},8,["modelValue","title","subtitle","validation"])]),_:1})}const cl=F(bl,[["render",gl]]),Fl=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-form-with-validation', 'Dialog form with validation')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-with-validation', 'Form with validation')"
      :subtitle="$tr('ui.examples.fill-the-form', 'Fill the form')"
      :validation="validation"
      @click:submitButton="validation = true"
      @click:validateButton="() => { validation = false; dialogOpen = false; }"
    >
      <template
        #body
      >
        <FSTextField
          :label="$tr('ui.examples.label', 'Label')"
          :required="true"
          :rules="[TextRules.required()]"
          v-model="label"
        />
      </template>
      <template
        #validation
      >
        <FSSpan
          :color="ColorEnum.Success"
        >
          {{ $tr("ui.examples.validation-done-you-may-close-this", "Validation done, you may close this dialog") }}
        </FSSpan>
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogFormWithValidation",
  setup() {
    const dialogOpen = ref(false);
    const validation = ref(false);
    const label = ref("");

    return {
      ColorEnum,
      TextRules,
      dialogOpen,
      label,
      validation
    };
  }
});
<\/script>
`,vl=c({name:"DialogFormNoButtons",setup(){const e=a(!1),l=a("");return{ColorEnum:b,TextRules:G,dialogOpen:e,label:l}}});function Sl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.disabled-buttons-dialog","Disabled buttons dialog"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(Q,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[2]||(l[2]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.no-buttons-dialog","No buttons dialog"),showCancelButton:!1,showSubmitButton:!1},{body:t(()=>[n(Me,{label:e.$tr("ui.examples.label","Label"),required:!0,rules:[e.TextRules.required()],modelValue:e.label,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label=o)},null,8,["label","rules","modelValue"])]),_:1},8,["modelValue","title"])]),_:1})}const $l=F(vl,[["render",Sl]]),Bl=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.disabled-buttons-dialog', 'Disabled buttons dialog')"
      @click="dialogOpen = true"
    />
    <FSDialogForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.no-buttons-dialog', 'No buttons dialog')"
      :showCancelButton="false"
      :showSubmitButton="false"
    >
      <template
        #body
      >
        <FSTranslateField
          :label="$tr('ui.examples.label', 'Label')"
          :required="true"
          :rules="[TextRules.required()]"
          v-model="label"
        />
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogFormNoButtons",
  setup() {
    const dialogOpen = ref(false);
    const label = ref("");

    return {
      ColorEnum,
      TextRules,
      dialogOpen,
      label
    };
  }
});
<\/script>
`,Vl=c({name:"DialogMultipleForm",setup(){const e=a(!1),l=a(""),r=a(""),i=a("");return{ColorEnum:b,dialogOpen:e,label1:l,label2:r,label3:i}}}),Cl=c({name:"FSDialogMultiFormBody",components:{FSPagination:Ne,FSFadeOut:q,FSButton:f,FSForm:J,FSCol:g,FSRow:v,FSSpan:T,FSTabs:He,FSTab:Ae,FSIcon:le,FSWindow:We},props:{subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},variant:{type:String,required:!1,default:_e.Submit},steps:{type:Number,required:!0},showCancelButton:{type:Boolean,required:!1,default:!0},cancelButtonPrependIcon:{type:String,required:!1,default:null},cancelButtonLabel:{type:String,required:!1,default:null},cancelButtonAppendIcon:{type:String,required:!1,default:null},cancelButtonVariant:{type:String,required:!1,default:"standard"},cancelButtonColor:{type:String,required:!1,default:b.Light},showSubmitButton:{type:Boolean,required:!1,default:!0},submitButtonPrependIcon:{type:String,required:!1,default:null},submitButtonLabel:{type:String,required:!1,default:null},submitButtonAppendIcon:{type:String,required:!1,default:null},submitButtonVariant:{type:String,required:!1,default:"full"},submitButtonColor:{type:String,required:!1,default:b.Primary},load:{type:Boolean,required:!1,default:!1},disabled:{type:Boolean,required:!1,default:!1},mode:{type:String,required:!1,default:xe.Pagination},tabsColor:{type:String,required:!1,default:b.Primary}},emits:["click:cancelButton","click:submitButton"],setup(e,{emit:l,slots:r}){const{isMobileSized:i}=Ue(),{$tr:s}=Ie(),u=a(1),o=a(!1),p=a(Array.from({length:e.steps},()=>!1)),$=R=>!!r[R],X=V(()=>{const R={};for(let h=1;h<=e.steps;h++)R[`tab-${h}-icon`]=$(`tab-${h}-icon`);return R}),Y=V(()=>`calc(100vh - 42px - ${48+(i.value?24:32)+24+(e.subtitle?(i.value?16:20)+8:0)+(e.steps>1?28:0)+(i.value?36:40)+24}px)`),Z=V(()=>u.value===1?e.cancelButtonLabel??s("ui.common.cancel","Cancel"):s("ui.common.back","Back")),x=V(()=>u.value===e.steps?e.submitButtonLabel??s("ui.common.validate","Validate"):s("ui.common.next","Next")),_=V(()=>u.value===e.steps?e.submitButtonVariant??"full":"standard");return{props:e,previousButtonLabel:Z,nextButtonVariant:_,nextButtonLabel:x,currentStep:u,ColorEnum:b,maxHeight:Y,valids:p,valid:o,tabIconSlots:X,onPrevious:()=>{u.value>1?u.value--:l("click:cancelButton")},onSubmit:()=>{if(o.value)switch(u.value){case e.steps:l("click:submitButton");break;default:u.value++;break}}}}});function yl(e,l,r,i,s,u){return d(),m(g,{gap:"24px"},{default:t(()=>[e.props.mode==="pagination"?(d(),m(Ne,{key:0,width:"calc(100% - 16px)",pages:e.props.steps,modelValue:e.currentStep-1},null,8,["pages","modelValue"])):e.props.mode==="tabs"?(d(),m(He,{key:1,tab:e.currentStep-1,color:e.props.tabsColor,"onUpdate:tab":l[0]||(l[0]=o=>e.currentStep=o+1)},{default:t(()=>[(d(!0),z(K,null,O(e.props.steps,(o,p)=>(d(),m(Ae,{key:p},{default:t(()=>[S(e.$slots,`tab-${p+1}`,{},()=>[n(v,null,{default:t(()=>[e.tabIconSlots[`tab-${p+1}-icon`]?(d(),m(le,{key:0},{default:t(()=>[S(e.$slots,`tab-${p+1}-icon`)]),_:2},1024)):w("",!0),n(T,{font:p+1===e.currentStep?"text-button":"text-body"},{default:t(()=>[S(e.$slots,`tab-${p+1}-label`,{},()=>[B(k(e.$tr("ui.tabs.step.default","Step {0}",o)),1)])]),_:2},1032,["font"])]),_:2},1024)])]),_:2},1024))),128))]),_:3},8,["tab","color"])):w("",!0),n(We,{width:"100%",modelValue:e.currentStep-1},{default:t(()=>[(d(!0),z(K,null,O(e.props.steps,(o,p)=>(d(),m(J,{variant:e.props.variant,key:p,onSubmit:e.onSubmit,modelValue:e.valid,"onUpdate:modelValue":l[2]||(l[2]=$=>e.valid=$)},{default:t(()=>[n(g,{gap:"24px"},{default:t(()=>[n(q,{maxHeight:e.maxHeight},{default:t(()=>[S(e.$slots,`step-${o}`)]),_:2},1032,["maxHeight"]),n(v,null,{default:t(()=>[S(e.$slots,"left-footer"),n(v,{class:"fs-dialog-actions",align:"top-right",wrap:!1},{default:t(()=>[e.props.showCancelButton||e.currentStep>1?(d(),m(f,{key:0,prependIcon:e.props.cancelButtonPrependIcon,appendIcon:e.props.cancelButtonAppendIcon,variant:e.props.cancelButtonVariant,color:e.props.cancelButtonColor,label:e.previousButtonLabel,onClick:l[1]||(l[1]=$=>e.onPrevious())},null,8,["prependIcon","appendIcon","variant","color","label"])):w("",!0),e.props.showSubmitButton||e.currentStep<e.props.steps?(d(),m(f,{key:1,type:"submit",prependIcon:e.props.submitButtonPrependIcon,appendIcon:e.props.submitButtonAppendIcon,color:e.props.submitButtonColor,variant:e.nextButtonVariant,disabled:e.props.disabled,label:e.nextButtonLabel,load:e.props.load},null,8,["prependIcon","appendIcon","color","variant","disabled","label","load"])):w("",!0)]),_:1})]),_:3})]),_:2},1024)]),_:2},1032,["variant","onSubmit","modelValue"]))),128))]),_:3},8,["modelValue"])]),_:3})}const Ke=F(Cl,[["render",yl]]),Dl=c({name:"FSDialogMultiForm",components:{FSDialogMultiFormBody:Ke,FSDialog:C},props:{title:{type:String,required:!1,default:null},subtitle:{type:String,required:!1,default:null},width:{type:[Array,String,Number],required:!1,default:"auto"},modelValue:{type:Boolean,required:!1,default:!1},steps:{type:Number,required:!0}},emits:["update:modelValue","click:submitButton"],setup(e){return{props:e}}});function kl(e,l,r,i,s,u){return d(),m(C,j({subtitle:e.props.subtitle,title:e.props.title,width:e.props.width,modelValue:e.props.modelValue,"onUpdate:modelValue":l[2]||(l[2]=o=>e.$emit("update:modelValue",o))},e.$attrs),{body:t(()=>[n(Ke,j({subtitle:e.props.subtitle,steps:e.props.steps,"onClick:submitButton":l[0]||(l[0]=o=>e.$emit("click:submitButton")),"onClick:cancelButton":l[1]||(l[1]=o=>e.$emit("update:modelValue",!1))},e.$attrs),Le({_:2},[O(e.$slots,(o,p)=>({name:p,fn:t($=>[S(e.$slots,p,Pe(Ee($)))])}))]),1040,["subtitle","steps"])]),_:3},16,["subtitle","title","width","modelValue"])}const je=F(Dl,[["render",kl]]);function wl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-multiform","Dialog multiform"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(je,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[4]||(l[4]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.form-1","Form 1"),subtitle:e.$tr("ui.examples.3-pages-form","3 pages form"),showCancelButton:!0,showSubmitButton:!0,steps:3,"onClick:submitButton":l[5]||(l[5]=o=>e.dialogOpen=!1)},{"step-1":t(()=>[n(D,{label:e.$tr("ui.examples.label-1","Label 1"),modelValue:e.label1,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label1=o)},null,8,["label","modelValue"])]),"step-2":t(()=>[n(D,{label:e.$tr("ui.examples.label-2","Label 2"),modelValue:e.label2,"onUpdate:modelValue":l[2]||(l[2]=o=>e.label2=o)},null,8,["label","modelValue"])]),"step-3":t(()=>[n(D,{label:e.$tr("ui.examples.label-3","Label 3"),modelValue:e.label3,"onUpdate:modelValue":l[3]||(l[3]=o=>e.label3=o)},null,8,["label","modelValue"])]),_:1},8,["modelValue","title","subtitle"])]),_:1})}const Ol=F(Vl,[["render",wl]]),ql=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-multiform', 'Dialog multiform')"
      @click="dialogOpen = true"
    />
    <FSDialogMultiForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :subtitle="$tr('ui.examples.3-pages-form', '3 pages form')"
      :showCancelButton="true"
      :showSubmitButton="true"
      :steps="3"
      @click:submitButton="dialogOpen = false"
    >
      <template
        #step-1
      >
        <FSTextField
          :label="$tr('ui.examples.label-1', 'Label 1')"
          v-model="label1"
        />
      </template>
      <template
        #step-2
      >
        <FSTextField
          :label="$tr('ui.examples.label-2', 'Label 2')"
          v-model="label2"
        />
      </template>
      <template
        #step-3
      >
        <FSTextField
          :label="$tr('ui.examples.label-3', 'Label 3')"
          v-model="label3"
        />
      </template>
    </FSDialogMultiForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogMultipleForm",
  setup() {
    const dialogOpen = ref(false);
    const label1 = ref("");
    const label2 = ref("");
    const label3 = ref("");

    return {
      ColorEnum,
      dialogOpen,
      label1,
      label2,
      label3
    };
  }
});
<\/script>
`,Tl=c({name:"DialogRemove",setup(){const e=a(!1),l=a(!1),r=a(!1),i=a(!1),s=a(!1),u=a(!1);return{dialog1:e,dialog2:r,dialog3:s,removing1:l,removing2:i,removing3:u}}});function Rl(e,l,r,i,s,u){return d(),m(v,{gap:"10px"},{default:t(()=>[n(f,{label:e.$tr("ui.examples.dialog-singular","Dialog - singular"),onClick:l[0]||(l[0]=o=>e.dialog1=!0)},null,8,["label"]),n(f,{label:e.$tr("ui.examples.dialog-plural","Dialog - plural"),onClick:l[1]||(l[1]=o=>e.dialog2=!0)},null,8,["label"]),n(f,{label:e.$tr("ui.examples.dialog-large-number","Dialog - large number"),onClick:l[2]||(l[2]=o=>e.dialog3=!0)},null,8,["label"]),n(ee,{modelValue:e.dialog1,"onUpdate:modelValue":l[3]||(l[3]=o=>e.dialog1=o),removeTotal:1,removing:e.removing1,"onClick:submitButton":l[4]||(l[4]=o=>e.removing1=!0)},null,8,["modelValue","removing"]),n(ee,{modelValue:e.dialog2,"onUpdate:modelValue":l[5]||(l[5]=o=>e.dialog2=o),removeTotal:12,removing:e.removing2,"onClick:submitButton":l[6]||(l[6]=o=>e.removing2=!0)},null,8,["modelValue","removing"]),n(ee,{modelValue:e.dialog3,"onUpdate:modelValue":l[7]||(l[7]=o=>e.dialog3=o),removeTotal:9999999,removing:e.removing3,"onClick:submitButton":l[8]||(l[8]=o=>e.removing3=!0)},null,8,["modelValue","removing"])]),_:1})}const hl=F(Tl,[["render",Rl]]),Il=`<template>
  <FSRow
    gap="10px"
  >
    <FSButton
      :label="$tr('ui.examples.dialog-singular', 'Dialog - singular')"
      @click="dialog1 = true"
    />
    <FSButton
      :label="$tr('ui.examples.dialog-plural', 'Dialog - plural')"
      @click="dialog2 = true"
    />
    <FSButton
      :label="$tr('ui.examples.dialog-large-number', 'Dialog - large number')"
      @click="dialog3 = true"
    />
    <FSDialogRemove
      v-model="dialog1"
      :removeTotal="1"
      :removing="removing1"
      @click:submitButton="removing1 = true"
    />
    <FSDialogRemove
      v-model="dialog2"
      :removeTotal="12"
      :removing="removing2"
      @click:submitButton="removing2 = true"
    />
    <FSDialogRemove
      v-model="dialog3"
      :removeTotal="9999999"
      :removing="removing3"
      @click:submitButton="removing3 = true"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "DialogRemove",
  setup() {
    const dialog1 = ref(false);
    const removing1 = ref(false);
    const dialog2 = ref(false);
    const removing2 = ref(false);
    const dialog3 = ref(false);
    const removing3 = ref(false);

    return {
      dialog1,
      dialog2,
      dialog3,
      removing1,
      removing2,
      removing3
    };
  }
});
<\/script>
`,Ll=c({name:"DialogFullScreen",setup(){const e=a(!1);return{ColorEnum:b,dialogOpen:e}}});function Pl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-fullscreen","Dialog fullscreen"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(C,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[2]||(l[2]=o=>e.dialogOpen=o),title:e.$tr("ui.examples.form-1","Form 1"),fullscreen:!0,width:"100%"},{default:t(()=>[n(el,{width:"100%",height:"100%",padding:"20px",border:!1},{default:t(()=>[n(q,{maxHeight:"100%",scrollOutside:!1},{default:t(()=>[n(g,null,{default:t(()=>[(d(),z(K,null,O(100,o=>n(T,{key:o},{default:t(()=>[B(k(e.$tr("ui.examples.this-is-a-fullscreen-dialog","This is a fullscreen dialog")),1)]),_:1})),64)),n(f,{label:e.$tr("ui.examples.close","Close"),onClick:l[1]||(l[1]=o=>e.dialogOpen=!1)},null,8,["label"])]),_:1})]),_:1})]),_:1})]),_:1},8,["modelValue","title"])]),_:1})}const El=F(Ll,[["render",Pl]]),Ul=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-fullscreen', 'Dialog fullscreen')"
      @click="dialogOpen = true"
    />
    <FSDialog
      v-model="dialogOpen"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :fullscreen="true"
      width="100%"
    >
      <FSCard
        width="100%"
        height="100%"
        padding="20px"
        :border="false"
      >
        <FSFadeOut
          maxHeight="100%"
          :scrollOutside="false"
        >
          <FSCol>
            <FSSpan
              v-for="i in 100"
              :key="i"
            >
              {{ $tr("ui.examples.this-is-a-fullscreen-dialog", "This is a fullscreen dialog") }}
            </FSSpan>
            <FSButton
              :label="$tr('ui.examples.close', 'Close')"
              @click="dialogOpen = false"
            />
          </FSCol>
        </FSFadeOut>
      </FSCard>
    </FSDialog>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogFullScreen",
  setup() {
    const dialogOpen = ref(false);

    return {
      ColorEnum,
      dialogOpen
    };
  }
});
<\/script>
`,Ml=c({name:"DialogTabsForm",setup(){const e=a(!1),l=a(""),r=a(""),i=a("");return{ColorEnum:b,dialogOpen:e,label1:l,label2:r,label3:i}}});function Nl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.dialog-multiform","Dialog multiform"),onClick:l[0]||(l[0]=o=>e.dialogOpen=!0)},null,8,["color","label"]),n(je,{modelValue:e.dialogOpen,"onUpdate:modelValue":l[4]||(l[4]=o=>e.dialogOpen=o),width:"500px",title:e.$tr("ui.examples.form-1","Form 1"),subtitle:e.$tr("ui.examples.3-pages-form","3 pages form"),showCancelButton:!0,showSubmitButton:!0,steps:3,mode:"tabs","onClick:submitButton":l[5]||(l[5]=o=>e.dialogOpen=!1)},{"tab-1":t(()=>[n(v,{gap:"8px"},{default:t(()=>[n(le,null,{default:t(()=>[...l[6]||(l[6]=[B(" mdi-cog ",-1)])]),_:1}),n(T,null,{default:t(()=>[B(k(e.$tr("ui.examples.configuration","Configuration")),1)]),_:1}),n(ll,{label:"2"})]),_:1})]),"tab-2-icon":t(()=>[...l[7]||(l[7]=[B(" mdi-home ",-1)])]),"tab-2-label":t(()=>[B(k(e.$tr("ui.examples.home","Home")),1)]),"step-1":t(()=>[n(D,{label:e.$tr("ui.examples.label-1","Label 1"),modelValue:e.label1,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label1=o)},null,8,["label","modelValue"])]),"step-2":t(()=>[n(D,{label:e.$tr("ui.examples.label-2","Label 2"),modelValue:e.label2,"onUpdate:modelValue":l[2]||(l[2]=o=>e.label2=o)},null,8,["label","modelValue"])]),"step-3":t(()=>[n(D,{label:e.$tr("ui.examples.label-3","Label 3"),modelValue:e.label3,"onUpdate:modelValue":l[3]||(l[3]=o=>e.label3=o)},null,8,["label","modelValue"])]),_:1},8,["modelValue","title","subtitle"])]),_:1})}const Al=F(Ml,[["render",Nl]]),Hl=`<template>
  <FSCol>
    <FSButton
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.dialog-multiform', 'Dialog multiform')"
      @click="dialogOpen = true"
    />
    <FSDialogMultiForm
      v-model="dialogOpen"
      width="500px"
      :title="$tr('ui.examples.form-1', 'Form 1')"
      :subtitle="$tr('ui.examples.3-pages-form', '3 pages form')"
      :showCancelButton="true"
      :showSubmitButton="true"
      :steps="3"
      mode="tabs"
      @click:submitButton="dialogOpen = false"
    >
      <template
        #tab-1
      >
        <FSRow
          gap="8px"
        >
          <FSIcon>
            mdi-cog
          </FSIcon>
          <FSSpan>
            {{ $tr("ui.examples.configuration", "Configuration") }}
          </FSSpan>
          <FSChip
            label="2"
          />
        </FSRow>
      </template>
      <template
        #tab-2-icon
      >
        mdi-home
      </template>
      <template
        #tab-2-label
      >
        {{ $tr("ui.examples.home", "Home") }}
      </template>
      <template
        #step-1
      >
        <FSTextField
          :label="$tr('ui.examples.label-1', 'Label 1')"
          v-model="label1"
        />
      </template>
      <template
        #step-2
      >
        <FSTextField
          :label="$tr('ui.examples.label-2', 'Label 2')"
          v-model="label2"
        />
      </template>
      <template
        #step-3
      >
        <FSTextField
          :label="$tr('ui.examples.label-3', 'Label 3')"
          v-model="label3"
        />
      </template>
    </FSDialogMultiForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "DialogTabsForm",
  setup() {
    const dialogOpen = ref(false);
    const label1 = ref("");
    const label2 = ref("");
    const label3 = ref("");

    return {
      ColorEnum,
      dialogOpen,
      label1,
      label2,
      label3
    };
  }
});
<\/script>
`,Wl=c({name:"DialogFormRef",setup(){const e=a(null),l=a(!1),r=a(""),i=a(null),s=a(0);return{ColorEnum:b,dialog:l,dialogRef:e,isValidForm:i,label:r,TextRules:G,validations:s,resetValidation:()=>{var p;(p=e.value)==null||p.resetFormValidation()},validate:async()=>{if(!e.value)return;(await e.value.validateForm()).valid&&s.value++}}}});function zl(e,l,r,i,s,u){return d(),m(g,null,{default:t(()=>[n(f,{label:e.$tr("ui.examples.open-manual-validation-dialog","Open manual validation dialog"),color:e.ColorEnum.Primary,onClick:l[0]||(l[0]=o=>e.dialog=!0)},null,8,["label","color"]),n(Q,{ref:"dialogRef",width:"500px",title:e.$tr("ui.examples.manual-validation-dialog","Manual validation dialog"),modelValue:e.dialog,"onUpdate:modelValue":l[2]||(l[2]=o=>e.dialog=o),"onUpdate:isValidForm":l[3]||(l[3]=o=>e.isValidForm=o)},{body:t(()=>[n(g,null,{default:t(()=>[n(Me,{label:e.$tr("ui.examples.label","Label"),required:!0,rules:[e.TextRules.required()],modelValue:e.label,"onUpdate:modelValue":l[1]||(l[1]=o=>e.label=o)},null,8,["label","rules","modelValue"]),n(v,null,{default:t(()=>[n(f,{label:e.$tr("ui.examples.validate-form","Validate form"),onClick:e.validate},null,8,["label","onClick"]),n(f,{label:e.$tr("ui.examples.reset-validation","Reset validation"),onClick:e.resetValidation},null,8,["label","onClick"])]),_:1}),n(oe,null,{default:t(()=>[B(k(e.$tr("ui.examples.form-is-valid","Form is valid: {0}",String(e.isValidForm===!0))),1)]),_:1}),n(oe,null,{default:t(()=>[B(k(e.$tr("ui.examples.validated-times","Validated {0} times",e.validations)),1)]),_:1})]),_:1})]),_:1},8,["title","modelValue"])]),_:1})}const Kl=F(Wl,[["render",zl]]),jl=`<template>
  <FSCol>
    <FSButton
      :label="$tr('ui.examples.open-manual-validation-dialog', 'Open manual validation dialog')"
      :color="ColorEnum.Primary"
      @click="dialog = true"
    />
    <FSDialogForm
      ref="dialogRef"
      width="500px"
      :title="$tr('ui.examples.manual-validation-dialog', 'Manual validation dialog')"
      v-model="dialog"
      @update:isValidForm="isValidForm = $event"
    >
      <template
        #body
      >
        <FSCol>
          <FSTranslateField
            :label="$tr('ui.examples.label', 'Label')"
            :required="true"
            :rules="[TextRules.required()]"
            v-model="label"
          />
          <FSRow>
            <FSButton
              :label="$tr('ui.examples.validate-form', 'Validate form')"
              @click="validate"
            />
            <FSButton
              :label="$tr('ui.examples.reset-validation', 'Reset validation')"
              @click="resetValidation"
            />
          </FSRow>
          <FSText>
            {{ $tr("ui.examples.form-is-valid", "Form is valid: {0}", String(isValidForm === true)) }}
          </FSText>
          <FSText>
            {{ $tr("ui.examples.validated-times", "Validated {0} times", validations) }}
          </FSText>
        </FSCol>
      </template>
    </FSDialogForm>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum, TextRules } from "@dative-gpi/foundation-shared-components/models";

import type FSDialogForm from "@dative-gpi/foundation-shared-components/components/FSDialogForm.vue";

export default defineComponent({
  name: "DialogFormRef",
  setup() {
    const dialogRef = ref<InstanceType<typeof FSDialogForm> | null>(null);
    const dialog = ref(false);
    const label = ref("");
    const isValidForm = ref<boolean | null>(null);
    const validations = ref(0);

    const validate = async (): Promise<void> => {
      if (!dialogRef.value) {
        return;
      }
      const form = await dialogRef.value.validateForm();
      if (form.valid) {
        validations.value++;
      }
    };

    const resetValidation = (): void => {
      dialogRef.value?.resetFormValidation();
    };

    return {
      ColorEnum,
      dialog,
      dialogRef,
      isValidForm,
      label,
      TextRules,
      validations,
      resetValidation,
      validate
    };
  }
});
<\/script>
`,cn={title:"Shared/Components/Dialog",component:C,tags:["autodocs"],argTypes:{...Xe([Ye],C),...Qe(C)}},I={render:e=>({components:{FSDialog:C},setup(){return{args:e}},template:`
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:!0,title:"Basic dialog",width:"500px"}},L={render:()=>y(tl),parameters:{controls:{disable:!0},docs:{source:{code:al}}}},P={render:()=>y(pl),parameters:{controls:{disable:!0},docs:{source:{code:fl}}}},E={render:()=>y(cl),parameters:{controls:{disable:!0},docs:{source:{code:Fl}}}},U={render:()=>y($l),parameters:{controls:{disable:!0},docs:{source:{code:Bl}}}},M={render:()=>y(Kl),parameters:{controls:{disable:!0},docs:{source:{code:jl}}}},N={render:()=>y(Ol),parameters:{controls:{disable:!0},docs:{source:{code:ql}}}},A={render:()=>y(hl),parameters:{controls:{disable:!0},docs:{source:{code:Il}}}},H={render:()=>y(El),parameters:{controls:{disable:!0},docs:{source:{code:Ul}}}},W={render:()=>y(Al),parameters:{controls:{disable:!0},docs:{source:{code:Hl}}}},Fn=["Default","Submit","Form","FormWithValidation","FormNoButtons","FormRef","MultipleForm","Remove","FullScreen","TabsForm"];var ne,te,ae;I.parameters={...I.parameters,docs:{...(ne=I.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSDialog },
    setup() {
      return { args };
    },
    template: \`
      <FSDialog
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: true,
    title: "Basic dialog",
    width: "500px",
  },
}`,...(ae=(te=I.parameters)==null?void 0:te.docs)==null?void 0:ae.source}}};var re,ie,ue;L.parameters={...L.parameters,docs:{...(re=L.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => h(DialogSubmit),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogSubmitSource } } }
}`,...(ue=(ie=L.parameters)==null?void 0:ie.docs)==null?void 0:ue.source}}};var se,de,me;P.parameters={...P.parameters,docs:{...(se=P.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => h(DialogForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormSource } } }
}`,...(me=(de=P.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var pe,fe,be;E.parameters={...E.parameters,docs:{...(pe=E.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => h(DialogFormWithValidation),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormWithValidationSource } } }
}`,...(be=(fe=E.parameters)==null?void 0:fe.docs)==null?void 0:be.source}}};var ge,ce,Fe;U.parameters={...U.parameters,docs:{...(ge=U.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => h(DialogFormNoButtons),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormNoButtonsSource } } }
}`,...(Fe=(ce=U.parameters)==null?void 0:ce.docs)==null?void 0:Fe.source}}};var ve,Se,$e;M.parameters={...M.parameters,docs:{...(ve=M.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  render: () => h(DialogFormRef),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFormRefSource } } }
}`,...($e=(Se=M.parameters)==null?void 0:Se.docs)==null?void 0:$e.source}}};var Be,Ve,Ce;N.parameters={...N.parameters,docs:{...(Be=N.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: () => h(DialogMultipleForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogMultipleFormSource } } }
}`,...(Ce=(Ve=N.parameters)==null?void 0:Ve.docs)==null?void 0:Ce.source}}};var ye,De,ke;A.parameters={...A.parameters,docs:{...(ye=A.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => h(DialogRemove),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogRemoveSource } } }
}`,...(ke=(De=A.parameters)==null?void 0:De.docs)==null?void 0:ke.source}}};var we,Oe,qe;H.parameters={...H.parameters,docs:{...(we=H.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => h(DialogFullScreen),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogFullScreenSource } } }
}`,...(qe=(Oe=H.parameters)==null?void 0:Oe.docs)==null?void 0:qe.source}}};var Te,Re,he;W.parameters={...W.parameters,docs:{...(Te=W.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => h(DialogTabsForm),
  parameters: { controls: { disable: true }, docs: { source: { code: DialogTabsFormSource } } }
}`,...(he=(Re=W.parameters)==null?void 0:Re.docs)==null?void 0:he.source}}};export{I as Default,P as Form,U as FormNoButtons,M as FormRef,E as FormWithValidation,H as FullScreen,N as MultipleForm,A as Remove,L as Submit,W as TabsForm,Fn as __namedExportsOrder,cn as default};
