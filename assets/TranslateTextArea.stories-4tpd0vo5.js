import{aa as C,aS as Z,r as o,c as _,Q as ee,ag as q,al as U,b as n,ai as ae,av as h,aj as l,m as te,F as k,an as v,as as B,at as ne,au as re,ah as w,az as le,ao as R,ap as A,A as K}from"./iframe-Cj2ttLEu.js";import{_ as N}from"./FSDialogSubmit-Dm6pSc4x.js";import{_ as g}from"./FSTextArea-B_Z8iiKh.js";import{F as O}from"./FSButton-rojmkbRL.js";import{F as Q}from"./FSIcon-BBsQHmYN.js";import{_ as J}from"./FSSpan-DOE4Ga_2.js";import{F as D}from"./FSRow-BSlmTsCq.js";import{C as b,u as oe}from"./useColors-nOdo2XZ2.js";import{F as $}from"./FSCol-DHHZv121.js";import{_ as y}from"./FSDivider-DWAN6bqU.js";import{b as se}from"./rules-Cdk9DLJR.js";import{_ as ie}from"./FSForm-BG7dAxZI.js";import{F as ue}from"./FSText-CsyEJBoc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-A_NF1uyt.js";import"./useBreakpoints-AKP3XcxB.js";import"./css-DsfpuPmX.js";import"./FSDialog-D9MumRox.js";import"./FSCard-CxEDYwGB.js";import"./FSRouterLink-BFYwQFcw.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./transition-CN7hegjx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSBaseField-Dr0Q4XzG.js";import"./useSlots-BCLRn2H4.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./VIcon-CWaX5SSm.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./rounded-v9l-in7i.js";import"./index-BbGajGbl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CvkhM9MF.js";import"./times-CqUFey1a.js";import"./useDateFormat-DM8lWumx.js";import"./startOfDay-C4pDH4rb.js";const de=C({name:"FSTranslateTextArea",components:{FSDialogSubmit:N,FSTextArea:g,FSButton:O,FSIcon:Q,FSSpan:J,FSRow:D},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:b.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=Z(),{getColors:s}=oe(),i=o(!1),r=o(e.translations),t=s(b.Light),m=s(b.Dark),c=_(()=>e.disabled?{"--fs-translate-field-color":t.dark}:{"--fs-translate-field-color":m.base}),M=d=>{if(!r.value)return"";const p=r.value.find(T=>T.languageCode===d);return!p||!p[e.property]?"":p[e.property]??""},W=(d,p)=>{if(!r.value){r.value=[{languageCode:d,[e.property]:p}];return}const T=r.value.find(Y=>Y.languageCode===d);T?T[e.property]=p:r.value.push({languageCode:d,[e.property]:p})},X=()=>{i.value=!1,e.disabled||a("update:translations",r.value)};return ee(()=>e.translations,d=>{r.value=d},{immediate:!0,deep:!0}),{props:e,innerTranslations:r,ColorEnum:b,languages:u,dialog:i,style:c,getTranslation:M,setTranslation:W,onSubmit:X}}});function pe(e,a,u,s,i,r){return v(),U(k,null,[n(g,te({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ae({append:l(()=>[n(O,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),B(e.$slots,"append")]),_:2},[h(e.$slots,(t,m)=>({name:m,fn:l(c=>[B(e.$slots,m,ne(re(c)))])}))]),1040,["disabled","modelValue"]),n(N,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:l(()=>[n($,{gap:"32px"},{default:l(()=>[n(g,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n($,{gap:"20px"},{default:l(()=>[(v(!0),U(k,null,h(e.languages,(t,m)=>(v(),w(g,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:l(()=>[n(D,{wrap:!1,align:"center-left"},{default:l(()=>[n(J,{font:"text-overline",style:le(e.style)},{default:l(()=>[R(A(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(Q,null,{default:l(()=>[R(A(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=q(de,[["render",pe]]),me=C({name:"TranslateTextAreaVariations",setup(){const e=o(null),a=o([]),u=o("Hello there"),s=o([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=o("General Kenobi"),r=o([]);return{translations1:a,translations2:s,translations3:r,value1:e,value2:u,value3:i}}});function fe(e,a,u,s,i,r){return v(),w($,null,{default:l(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const ce=q(me,[["render",fe]]),ve=`<template>
  <FSCol>
    <FSTranslateTextArea
      :label="$tr('ui.examples.translation', 'Translation')"
      v-model="value1"
      v-model:translations="translations1"
      :rows="4"
    />
    <FSDivider />
    <FSTranslateTextArea
      :label="$tr('ui.examples.required-translation-with-description', 'Required translation, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      :autoGrow="false"
      v-model="value2"
      v-model:translations="translations2"
    />
    <FSDivider />
    <FSTranslateTextArea
      :label="$tr('ui.examples.disabled-translation-with-description', 'Disabled translation, with description')"
      :description="$tr('ui.examples.description', 'description')"
      :disabled="true"
      v-model="value3"
      v-model:translations="translations3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import type { Translation } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TranslateTextAreaVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const translations1 = ref<Translation[]>([]);
    const value2 = ref("Hello there");
    const translations2 = ref([{ languageCode: "fr-FR", label: "Bonjour ici" }]);
    const value3 = ref("General Kenobi");
    const translations3 = ref<Translation[]>([]);

    return {
      translations1,
      translations2,
      translations3,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Te=C({name:"TranslateTextAreaRules",setup(){const e=o(!1),a=o(""),u=o([]),s=o(""),i=o([]);return{TextRules:se,translations1:u,translations2:i,valid:e,value1:a,value2:s}}});function be(e,a,u,s,i,r){return v(),w(ie,{modelValue:e.valid,"onUpdate:modelValue":a[4]||(a[4]=t=>e.valid=t)},{default:l(()=>[n($,null,{default:l(()=>[n(D,null,{default:l(()=>[n(ue,null,{default:l(()=>[R(" Form validity: "+A(e.valid??"false"),1)]),_:1})]),_:1}),n(y),n(f,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t)},null,8,["label","rules","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const Se=q(Te,[["render",be]]),Ve=`<template>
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
      <FSTranslateTextArea
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
        v-model:translations="translations1"
      />
      <FSDivider />
      <FSTranslateTextArea
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
        v-model:translations="translations2"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TextRules, type Translation } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "TranslateTextAreaRules",
  setup() {
    const valid = ref(false);
    const value1 = ref("");
    const translations1 = ref<Translation[]>([]);
    const value2 = ref("");
    const translations2 = ref<Translation[]>([]);

    return {
      TextRules,
      translations1,
      translations2,
      valid,
      value1,
      value2
    };
  }
});
<\/script>
`,ga={title:"Shared/Components/Input fields/TranslateTextArea",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},S={args:{label:"Translated text",modelValue:"Hello there"}},V={render:()=>K(ce),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},F={render:()=>K(Se),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},$a=["Default","Variations","Rules"];var x,I,P;S.parameters={...S.parameters,docs:{...(x=S.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
}`,...(P=(I=S.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var H,G,L;V.parameters={...V.parameters,docs:{...(H=V.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}`,...(L=(G=V.parameters)==null?void 0:G.docs)==null?void 0:L.source}}};var j,z,E;F.parameters={...F.parameters,docs:{...(j=F.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}`,...(E=(z=F.parameters)==null?void 0:z.docs)==null?void 0:E.source}}};export{S as Default,F as Rules,V as Variations,$a as __namedExportsOrder,ga as default};
