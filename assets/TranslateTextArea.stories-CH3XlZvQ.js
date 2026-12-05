import{aa as C,aR as Z,r as l,c as _,Q as ee,af as q,ak as U,b as n,ah as ae,au as h,ai as o,m as te,F as k,am as v,ar as B,as as ne,at as re,ag as w,ay as oe,an as R,ao as A,A as K}from"./iframe-ppFgzJ8E.js";import{_ as N}from"./FSDialogSubmit-BWldfBe_.js";import{_ as g}from"./FSTextArea-uwyU7DHP.js";import{_ as O}from"./FSButton-1w0FEPc7.js";import{_ as Q}from"./FSIcon-DepzVkr4.js";import{_ as J}from"./FSSpan-625qdm_i.js";import{_ as D}from"./FSRow-Bpg41V8x.js";import{C as b,u as le}from"./useColors-D7kjvMUA.js";import{F as $}from"./FSCol-DCWHRCug.js";import{_ as y}from"./FSDivider-SRm3QyQ-.js";import{T as se}from"./rules-SheZ4Q8e.js";import{_ as ie}from"./FSForm-BdGXbkx2.js";import{_ as ue}from"./FSText-DkBOd410.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-C4fP6hv8.js";import"./useBreakpoints-B_r3QWd7.js";import"./css-ByeDdacI.js";import"./FSDialog-BYey3KBQ.js";import"./FSCard-Dl9topPq.js";import"./FSRouterLink-BtdQPii8.js";import"./VProgressCircular-Cf6KGA9m.js";import"./color-DqIjgtG9.js";import"./intersectionObserver-jaWODp6l.js";import"./size-CHQVpzsu.js";import"./VDialog-GFAC0mWb.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./anchor-sqiP4xta.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./transition-D2-Y7a0H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./VDefaultsProvider-CXuLbqar.js";import"./FSBaseField-p4otrOET.js";import"./useSlots-BTEAcmOX.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VField-Bvf6H-ad.js";import"./index-Dn5VVAVP.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./VIcon-D_8kZPtG.js";import"./density-CUsFU21N.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./rounded-CLFqG-lF.js";import"./index-tCUyo4De.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Dv-JxTH3.js";import"./times-CqUFey1a.js";import"./useDateFormat-7Iq2_L9Y.js";import"./startOfDay-C4pDH4rb.js";const de=C({name:"FSTranslateTextArea",components:{FSDialogSubmit:N,FSTextArea:g,FSButton:O,FSIcon:Q,FSSpan:J,FSRow:D},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:b.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=Z(),{getColors:s}=le(),i=l(!1),r=l(e.translations),t=s(b.Light),m=s(b.Dark),c=_(()=>e.disabled?{"--fs-translate-field-color":t.dark}:{"--fs-translate-field-color":m.base}),M=d=>{if(!r.value)return"";const p=r.value.find(T=>T.languageCode===d);return!p||!p[e.property]?"":p[e.property]??""},W=(d,p)=>{if(!r.value){r.value=[{languageCode:d,[e.property]:p}];return}const T=r.value.find(Y=>Y.languageCode===d);T?T[e.property]=p:r.value.push({languageCode:d,[e.property]:p})},X=()=>{i.value=!1,e.disabled||a("update:translations",r.value)};return ee(()=>e.translations,d=>{r.value=d},{immediate:!0,deep:!0}),{props:e,innerTranslations:r,ColorEnum:b,languages:u,dialog:i,style:c,getTranslation:M,setTranslation:W,onSubmit:X}}});function pe(e,a,u,s,i,r){return v(),U(k,null,[n(g,te({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ae({append:o(()=>[n(O,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),B(e.$slots,"append")]),_:2},[h(e.$slots,(t,m)=>({name:m,fn:o(c=>[B(e.$slots,m,ne(re(c)))])}))]),1040,["disabled","modelValue"]),n(N,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:o(()=>[n($,{gap:"32px"},{default:o(()=>[n(g,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n($,{gap:"20px"},{default:o(()=>[(v(!0),U(k,null,h(e.languages,(t,m)=>(v(),w(g,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:o(()=>[n(D,{wrap:!1,align:"center-left"},{default:o(()=>[n(J,{font:"text-overline",style:oe(e.style)},{default:o(()=>[R(A(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(Q,null,{default:o(()=>[R(A(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=q(de,[["render",pe]]),me=C({name:"TranslateTextAreaVariations",setup(){const e=l(null),a=l([]),u=l("Hello there"),s=l([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=l("General Kenobi"),r=l([]);return{translations1:a,translations2:s,translations3:r,value1:e,value2:u,value3:i}}});function fe(e,a,u,s,i,r){return v(),w($,null,{default:o(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const ce=q(me,[["render",fe]]),ve=`<template>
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
`,Te=C({name:"TranslateTextAreaRules",setup(){const e=l(!1),a=l(""),u=l([]),s=l(""),i=l([]);return{TextRules:se,translations1:u,translations2:i,valid:e,value1:a,value2:s}}});function be(e,a,u,s,i,r){return v(),w(ie,{modelValue:e.valid,"onUpdate:modelValue":a[4]||(a[4]=t=>e.valid=t)},{default:o(()=>[n($,null,{default:o(()=>[n(D,null,{default:o(()=>[n(ue,null,{default:o(()=>[R(" Form validity: "+A(e.valid??"false"),1)]),_:1})]),_:1}),n(y),n(f,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t)},null,8,["label","rules","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const Se=q(Te,[["render",be]]),Ve=`<template>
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
`,ga={title:"Shared/Components/Input fields/TranslateTextArea",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},S={args:{label:"Translated text",modelValue:"Hello there"}},V={render:()=>K(ce),parameters:{controls:{disable:!0},docs:{source:{code:ve}}}},F={render:()=>K(Se),parameters:{controls:{disable:!0},docs:{source:{code:Ve}}}},$a=["Default","Variations","Rules"];var I,x,P;S.parameters={...S.parameters,docs:{...(I=S.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
}`,...(P=(x=S.parameters)==null?void 0:x.docs)==null?void 0:P.source}}};var H,G,L;V.parameters={...V.parameters,docs:{...(H=V.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}`,...(L=(G=V.parameters)==null?void 0:G.docs)==null?void 0:L.source}}};var E,j,z;F.parameters={...F.parameters,docs:{...(E=F.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}`,...(z=(j=F.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};export{S as Default,F as Rules,V as Variations,$a as __namedExportsOrder,ga as default};
