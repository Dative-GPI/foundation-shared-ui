import{ag as A,aX as le,r as i,c as se,K as ie,al as D,aq as k,b as n,an as ue,aA as E,ao as r,m as de,F as h,as as b,ax as H,ay as pe,az as me,am as U,aE as fe,at as B,au as q,B as J,s as ce}from"./iframe-CHdT1Dsh.js";import{_ as Q}from"./FSDialogSubmit-yk6ySGMw.js";import{_ as y}from"./FSTextArea-BhfiyfSx.js";import{_ as W}from"./FSButton-DE2717xg.js";import{_ as Z}from"./FSIcon-CVpC2YIh.js";import{_}from"./FSSpan-DOgtGiXg.js";import{_ as x}from"./FSRow-C4Mzg3R8.js";import{C as v,u as be}from"./useColors-DcO9tLdB.js";import{u as Te}from"./useConfirmEdit-Bb4Fl9bM.js";import{F as w}from"./FSCol-TykoByYv.js";import{_ as $}from"./FSDivider-Bm8htLy0.js";import{T as ve}from"./rules-7FPFoI0X.js";import{_ as Se}from"./FSForm-PocPT40Q.js";import{_ as ge}from"./FSText-jkujOz3O.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-CmTR45D5.js";import"./useBreakpoints-DPNULOQ8.js";import"./css-D4F6Be9X.js";import"./FSDialog-DeIfO3QE.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./useSlots-C9B7MCtF.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./index-CBbud8R4.js";import"./density-nJawhpsL.js";import"./useTextFonts-CWMYelCo.js";import"./attrs-MHE5gvkP.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./rounded-CgkkBhiK.js";import"./index-BK0plS3N.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-N-t_K49c.js";import"./times-CqUFey1a.js";import"./useDateFormat-CVEh4H_O.js";import"./startOfDay-C4pDH4rb.js";const Ve=A({name:"FSTranslateTextArea",components:{FSDialogSubmit:Q,FSTextArea:y,FSButton:W,FSIcon:Z,FSSpan:_,FSRow:x},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:v.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=le(),{getColors:l}=be(),d=i(!1),{actualParts:s,edit:t,save:m}=Te({modelValue:()=>e.translations,fromValue:o=>o??[],toValue:o=>o,emit:o=>a("update:translations",o)}),c=l(v.Light),ee=l(v.Dark),ae=se(()=>e.disabled?{"--fs-translate-field-color":c.dark}:{"--fs-translate-field-color":ee.base}),te=o=>{if(!s.value)return"";const p=s.value.find(T=>T.languageCode===o);return!p||!p[e.property]?"":p[e.property]??""},ne=(o,p)=>{if(!s.value){s.value=[{languageCode:o,[e.property]:p}];return}const T=s.value.find(oe=>oe.languageCode===o);T?T[e.property]=p:s.value.push({languageCode:o,[e.property]:p})},re=()=>{d.value=!1,e.disabled||m()};return ie(d,o=>{o&&t()}),{props:e,actualTranslations:s,ColorEnum:v,languages:u,dialog:d,style:ae,getTranslation:te,setTranslation:ne,onSubmit:re}}});function Fe(e,a,u,l,d,s){return b(),k(h,null,[n(y,de({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ue({append:r(()=>[n(W,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),H(e.$slots,"append")]),_:2},[E(e.$slots,(t,m)=>({name:m,fn:r(c=>[H(e.$slots,m,pe(me(c)))])}))]),1040,["disabled","modelValue"]),n(Q,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:r(()=>[n(w,{gap:"32px"},{default:r(()=>[n(y,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n(w,{gap:"20px"},{default:r(()=>[(b(!0),k(h,null,E(e.languages,(t,m)=>(b(),U(y,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:r(()=>[n(x,{wrap:!1,align:"center-left"},{default:r(()=>[n(_,{font:"text-overline",style:fe(e.style)},{default:r(()=>[B(q(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(Z,null,{default:r(()=>[B(q(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=D(Ve,[["render",Fe]]),ye=A({name:"TranslateTextAreaVariations",setup(){const e=i(null),a=i([]),u=i("Hello there"),l=i([{languageCode:"fr-FR",label:"Bonjour ici"}]),d=i("General Kenobi"),s=i([]);return{translations1:a,translations2:l,translations3:s,value1:e,value2:u,value3:d}}});function we(e,a,u,l,d,s){return b(),U(w,null,{default:r(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const $e=D(ye,[["render",we]]),Ce=`<template>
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
`;ce();const{expect:C,fn:De,screen:R}=__STORYBOOK_MODULE_TEST__,Ea={title:"Shared/Components/Input fields/TranslateTextArea",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},S={args:{label:"Translated text",modelValue:"Hello there"}},g={render:()=>J($e),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},V={render:()=>J(qe),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},F={args:{label:"Translated text",modelValue:"Hello",translations:[{languageCode:"fr-FR",label:"Bonjour"}],"onUpdate:translations":De()},play:async({canvasElement:e,userEvent:a,args:u})=>{const l=()=>a.click(e.querySelector(".mdi-translate").closest("button, .fs-button"));await l(),await a.type((await R.findAllByDisplayValue("Bonjour"))[0]," !"),await a.click(await R.findByRole("button",{name:"Cancel"})),await C(u["onUpdate:translations"]).not.toHaveBeenCalled(),await C(u.translations).toEqual([{languageCode:"fr-FR",label:"Bonjour"}]),await l(),await C((await R.findAllByDisplayValue("Bonjour"))[0]).toBeVisible()}},ha=["Default","Variations","Rules","CancelKeepsTranslations"];var I,j,L;S.parameters={...S.parameters,docs:{...(I=S.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: "Translated text",
    modelValue: "Hello there"
  }
}`,...(L=(j=S.parameters)==null?void 0:j.docs)==null?void 0:L.source}}};var P,K,O;g.parameters={...g.parameters,docs:{...(P=g.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaVariationsSource } } }
}`,...(O=(K=g.parameters)==null?void 0:K.docs)==null?void 0:O.source}}};var z,G,M;V.parameters={...V.parameters,docs:{...(z=V.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => h(TranslateTextAreaRules),
  parameters: { controls: { disable: true }, docs: { source: { code: TranslateTextAreaRulesSource } } }
}`,...(M=(G=V.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var N,X,Y;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(Y=(X=F.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};export{F as CancelKeepsTranslations,S as Default,V as Rules,g as Variations,ha as __namedExportsOrder,Ea as default};
