import{ai as A,a_ as le,r as i,c as se,K as ie,an as D,as as k,b as n,ap as ue,aC as E,aq as r,m as de,F as h,au as b,az as H,aA as pe,aB as me,ao as U,aG as fe,av as B,aw as q,B as Q,s as ce}from"./iframe-BNPwdpDM.js";import{_ as W}from"./FSDialogSubmit-DgRVeLJ8.js";import{_ as y}from"./FSTextArea-CqFSO4lc.js";import{_ as X}from"./FSButton-If7Tyrs8.js";import{_ as Z}from"./FSIcon-jVq2Stqv.js";import{_}from"./FSSpan-BkweY3rZ.js";import{_ as x}from"./FSRow-C7DTK866.js";import{C as v,u as be}from"./useColors-E_Q6oA-h.js";import{u as Te}from"./useConfirmEdit-CNUK2Q3h.js";import{F as w}from"./FSCol-XFdQJ_Q2.js";import{_ as $}from"./FSDivider-pf6DmaZj.js";import{T as ve}from"./rules-fMR5rpGC.js";import{_ as Se}from"./FSForm-EuUPriD1.js";import{_ as ge}from"./FSText-DeWK1YgR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-h6KMK7YX.js";import"./useBreakpoints-eb6EQl02.js";import"./css-Cp3D1Kes.js";import"./FSDialog-Bt61dP4G.js";import"./FSCard-DPHiPHiA.js";import"./FSRouterLink-CAS2BZex.js";import"./VProgressCircular-I90Uds2h.js";import"./color-B_cOBvLL.js";import"./intersectionObserver-DbuePb3W.js";import"./size-CCpC8Yt6.js";import"./VDialog-BVI8km_B.js";import"./VOverlay-CoPB58nf.js";import"./easing-DY7PVvcf.js";import"./anchor-BBlCQvvs.js";import"./lazy-VRuvpWwm.js";import"./router-CT941tmh.js";import"./scopeId-C6Tcm7w0.js";import"./transition-cS2hT4Jz.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C04SYrL5.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSBaseField-CB9ixHq7.js";import"./useRules-BaEZxeq_.js";import"./useSlots-CDldhK88.js";import"./VInput-VadDcZ20.js";import"./VIcon-0fn6ndsg.js";import"./index-u4cVXQkS.js";import"./density-DodmD8N_.js";import"./useTextFonts-DqeYydHx.js";import"./attrs-MHE5gvkP.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./rounded-BrsMGifT.js";import"./index-Bj9wjnnV.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-VLX0bg-c.js";import"./times-CqUFey1a.js";import"./useDateFormat-BXyvkYEW.js";import"./startOfDay-C4pDH4rb.js";const Ve=A({name:"FSTranslateTextArea",components:{FSDialogSubmit:W,FSTextArea:y,FSButton:X,FSIcon:Z,FSSpan:_,FSRow:x},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:v.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=le(),{getColors:l}=be(),d=i(!1),{actualParts:s,edit:t,save:m}=Te({modelValue:()=>e.translations,fromValue:o=>o??[],toValue:o=>o,emit:o=>a("update:translations",o)}),c=l(v.Light),ee=l(v.Dark),ae=se(()=>e.disabled?{"--fs-translate-field-color":c.dark}:{"--fs-translate-field-color":ee.base}),te=o=>{if(!s.value)return"";const p=s.value.find(T=>T.languageCode===o);return!p||!p[e.property]?"":p[e.property]??""},ne=(o,p)=>{if(!s.value){s.value=[{languageCode:o,[e.property]:p}];return}const T=s.value.find(oe=>oe.languageCode===o);T?T[e.property]=p:s.value.push({languageCode:o,[e.property]:p})},re=()=>{d.value=!1,e.disabled||m()};return ie(d,o=>{o&&t()}),{props:e,actualTranslations:s,ColorEnum:v,languages:u,dialog:d,style:ae,getTranslation:te,setTranslation:ne,onSubmit:re}}});function Fe(e,a,u,l,d,s){return b(),k(h,null,[n(y,de({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ue({append:r(()=>[n(X,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),H(e.$slots,"append")]),_:2},[E(e.$slots,(t,m)=>({name:m,fn:r(c=>[H(e.$slots,m,pe(me(c)))])}))]),1040,["disabled","modelValue"]),n(W,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:r(()=>[n(w,{gap:"32px"},{default:r(()=>[n(y,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n(w,{gap:"20px"},{default:r(()=>[(b(!0),k(h,null,E(e.languages,(t,m)=>(b(),U(y,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:r(()=>[n(x,{wrap:!1,align:"center-left"},{default:r(()=>[n(_,{font:"text-overline",style:fe(e.style)},{default:r(()=>[B(q(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(Z,null,{default:r(()=>[B(q(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=D(Ve,[["render",Fe]]),ye=A({name:"TranslateTextAreaVariations",setup(){const e=i(null),a=i([]),u=i("Hello there"),l=i([{languageCode:"fr-FR",label:"Bonjour ici"}]),d=i("General Kenobi"),s=i([]);return{translations1:a,translations2:l,translations3:s,value1:e,value2:u,value3:d}}});function we(e,a,u,l,d,s){return b(),U(w,null,{default:r(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const $e=D(ye,[["render",we]]),Ce=`<template>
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
`,Re=A({name:"TranslateTextAreaRules",setup(){const e=i(!1),a=i(""),u=i([]),l=i(""),d=i([]);return{TextRules:ve,translations1:u,translations2:d,valid:e,value1:a,value2:l}}});function Be(e,a,u,l,d,s){return b(),U(Se,{modelValue:e.valid,"onUpdate:modelValue":a[4]||(a[4]=t=>e.valid=t)},{default:r(()=>[n(w,null,{default:r(()=>[n(x,null,{default:r(()=>[n(ge,null,{default:r(()=>[B(" Form validity: "+q(e.valid??"false"),1)]),_:1})]),_:1}),n($),n(f,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t)},null,8,["label","rules","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","rules","modelValue","translations"])]),_:1})]),_:1},8,["modelValue"])}const qe=D(Re,[["render",Be]]),Ae=`<template>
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
`;ce();const{expect:C,fn:De,screen:R}=__STORYBOOK_MODULE_TEST__,ha={title:"Shared/Components/Input fields/TranslateTextArea",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},S={args:{label:"Translated text",modelValue:"Hello there"}},g={render:()=>Q($e),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},V={render:()=>Q(qe),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},F={args:{label:"Translated text",modelValue:"Hello",translations:[{languageCode:"fr-FR",label:"Bonjour"}],"onUpdate:translations":De()},play:async({canvasElement:e,userEvent:a,args:u})=>{const l=()=>a.click(e.querySelector(".mdi-translate").closest("button, .fs-button"));await l(),await a.type((await R.findAllByDisplayValue("Bonjour"))[0]," !"),await a.click(await R.findByRole("button",{name:"Cancel"})),await C(u["onUpdate:translations"]).not.toHaveBeenCalled(),await C(u.translations).toEqual([{languageCode:"fr-FR",label:"Bonjour"}]),await l(),await C((await R.findAllByDisplayValue("Bonjour"))[0]).toBeVisible()}},Ha=["Default","Variations","Rules","CancelKeepsTranslations"];var I,j,L;S.parameters={...S.parameters,docs:{...(I=S.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
}`,...(L=(j=S.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var P,K,G;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}`,...(G=(K=g.parameters)==null?void 0:K.docs)==null?void 0:G.source}}};var O,z,M;V.parameters={...V.parameters,docs:{...(O=V.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}`,...(M=(z=V.parameters)==null?void 0:z.docs)==null?void 0:M.source}}};var N,Y,J;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello",
    translations: [{ languageCode: "fr-FR", label: "Bonjour" }],
    "onUpdate:translations": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    const openDialog = () => userEvent.click(canvasElement.querySelector<HTMLElement>(".mdi-translate")!.closest<HTMLElement>("button, .fs-button")!);
    await openDialog();
    // Une zone de texte qui s'agrandit double son \`textarea\` (mesure de la hauteur) : on prend le premier.
    await userEvent.type((await screen.findAllByDisplayValue("Bonjour"))[0], " !");
    await userEvent.click(await screen.findByRole("button", { name: "Cancel" }));
    await expect(args["onUpdate:translations"]).not.toHaveBeenCalled();
    await expect(args.translations).toEqual([{ languageCode: "fr-FR", label: "Bonjour" }]);
    await openDialog();
    await expect((await screen.findAllByDisplayValue("Bonjour"))[0]).toBeVisible();
  }
}`,...(J=(Y=F.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};export{F as CancelKeepsTranslations,S as Default,V as Rules,g as Variations,Ha as __namedExportsOrder,ha as default};
