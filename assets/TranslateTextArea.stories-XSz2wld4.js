import{ag as C,aT as Z,r as l,c as _,R as ee,ah as q,am as U,b as n,aj as ae,aw as h,ak as o,m as te,F as k,ao as v,at as B,au as ne,av as re,ai as w,aA as oe,ap as R,aq as A,B as K}from"./iframe-BjKqRKjf.js";import{_ as N}from"./FSDialogSubmit-BiOBXk9O.js";import{_ as g}from"./FSTextArea-CIpJln1b.js";import{_ as O}from"./FSButton-C7hepGYw.js";import{_ as J}from"./FSIcon-DiTzNv1a.js";import{_ as M}from"./FSSpan-CptWd6s3.js";import{_ as D}from"./FSRow-db5Savue.js";import{C as b,u as le}from"./useColors-8Q79w0Aq.js";import{F as $}from"./FSCol-CCdNWctZ.js";import{_ as y}from"./FSDivider-IUdOQRX6.js";import{T as se}from"./rules-CAloxzh3.js";import{_ as ie}from"./FSForm-DdjKxDAd.js";import{_ as ue}from"./FSText-59EQn7HA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-rsE1CZRl.js";import"./useBreakpoints-DAjHR5jx.js";import"./css-CxSVYPaV.js";import"./FSDialog-CILIKuF_.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./VProgressCircular-BM9FaBBs.js";import"./color-DQV-D7Li.js";import"./intersectionObserver-CnXGshdi.js";import"./size-Dz1OuoDj.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./anchor-yCZ_Od4W.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./transition-DYJ_HvHG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./VDefaultsProvider-p-48zu_S.js";import"./FSBaseField-DhCOOgo7.js";import"./useSlots-_VsQYTYt.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VField-Cj8DvyzI.js";import"./index-DLxzKD-b.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./VIcon-BFBF-o8D.js";import"./density-DFlYXXFG.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./rounded-ClhruRe4.js";import"./index-Dx9YzAaq.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./useDateFormat-k403Fmas.js";import"./startOfDay-C4pDH4rb.js";const de=C({name:"FSTranslateTextArea",components:{FSDialogSubmit:N,FSTextArea:g,FSButton:O,FSIcon:J,FSSpan:M,FSRow:D},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:b.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=Z(),{getColors:s}=le(),i=l(!1),r=l(e.translations),t=s(b.Light),m=s(b.Dark),c=_(()=>e.disabled?{"--fs-translate-field-color":t.dark}:{"--fs-translate-field-color":m.base}),Q=d=>{if(!r.value)return"";const p=r.value.find(T=>T.languageCode===d);return!p||!p[e.property]?"":p[e.property]??""},W=(d,p)=>{if(!r.value){r.value=[{languageCode:d,[e.property]:p}];return}const T=r.value.find(Y=>Y.languageCode===d);T?T[e.property]=p:r.value.push({languageCode:d,[e.property]:p})},X=()=>{i.value=!1,e.disabled||a("update:translations",r.value)};return ee(()=>e.translations,d=>{r.value=d},{immediate:!0,deep:!0}),{props:e,actualTranslations:r,ColorEnum:b,languages:u,dialog:i,style:c,getTranslation:Q,setTranslation:W,onSubmit:X}}});function pe(e,a,u,s,i,r){return v(),U(k,null,[n(g,te({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ae({append:o(()=>[n(O,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),B(e.$slots,"append")]),_:2},[h(e.$slots,(t,m)=>({name:m,fn:o(c=>[B(e.$slots,m,ne(re(c)))])}))]),1040,["disabled","modelValue"]),n(N,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:o(()=>[n($,{gap:"32px"},{default:o(()=>[n(g,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n($,{gap:"20px"},{default:o(()=>[(v(!0),U(k,null,h(e.languages,(t,m)=>(v(),w(g,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:o(()=>[n(D,{wrap:!1,align:"center-left"},{default:o(()=>[n(M,{font:"text-overline",style:oe(e.style)},{default:o(()=>[R(A(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(J,null,{default:o(()=>[R(A(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=q(de,[["render",pe]]),me=C({name:"TranslateTextAreaVariations",setup(){const e=l(null),a=l([]),u=l("Hello there"),s=l([{languageCode:"fr-FR",label:"Bonjour ici"}]),i=l("General Kenobi"),r=l([]);return{translations1:a,translations2:s,translations3:r,value1:e,value2:u,value3:i}}});function fe(e,a,u,s,i,r){return v(),w($,null,{default:o(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n(y),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const ce=q(me,[["render",fe]]),ve=`<template>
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
}`,...(L=(G=V.parameters)==null?void 0:G.docs)==null?void 0:L.source}}};var j,E,z;F.parameters={...F.parameters,docs:{...(j=F.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}`,...(z=(E=F.parameters)==null?void 0:E.docs)==null?void 0:z.source}}};export{S as Default,F as Rules,V as Variations,$a as __namedExportsOrder,ga as default};
