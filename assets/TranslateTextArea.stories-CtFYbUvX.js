import{ap as A,b7 as le,r as i,c as se,L as ie,aw as D,aB as k,b as n,ay as ue,aL as E,az as r,m as de,F as h,aD as b,aI as I,aJ as pe,aK as me,ax as U,aP as fe,aE as B,aF as q,B as Q,s as ce}from"./iframe-DE0PSNpF.js";import{_ as W}from"./FSDialogSubmit-CoGdx7q8.js";import{_ as y}from"./FSTextArea-npzXBn52.js";import{_ as X}from"./FSButton-C8y4Fd45.js";import{_ as Z}from"./FSIcon-D691SAmY.js";import{_}from"./FSSpan-Dc3tA2yx.js";import{_ as x}from"./FSRow-4-fufKzE.js";import{C as v,u as be}from"./useColors-Fl1lmcuN.js";import{u as Te}from"./useConfirmEdit-6jlOZbm0.js";import{F as w}from"./FSCol-SFln5q6S.js";import{_ as $}from"./FSDivider-_22DEC3e.js";import{T as ve}from"./rules-DTgju45E.js";import{_ as Se}from"./FSForm-B_CK4I8b.js";import{_ as ge}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSFadeOut-DWZAwtgT.js";import"./useBreakpoints-C6_F8sBy.js";import"./css-Vx_gdQ6_.js";import"./FSDialog-f-gyeEv0.js";import"./FSCard-DTGX-Qok.js";import"./FSRouterLink-peYKLZ9L.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSBaseField-C0jsUpQy.js";import"./useRules-BZhNjTTp.js";import"./useSlots-8z78zF_U.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./index-MUeCrDeF.js";import"./density-D8tUBPLx.js";import"./useTextFonts-UiDDq2-4.js";import"./attrs-MHE5gvkP.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";const Ve=A({name:"FSTranslateTextArea",components:{FSDialogSubmit:W,FSTextArea:y,FSButton:X,FSIcon:Z,FSSpan:_,FSRow:x},props:{buttonPrependIcon:{type:String,required:!1,default:"mdi-translate"},buttonLabel:{type:String,required:!1,default:null},buttonAppendIcon:{type:String,required:!1,default:null},buttonVariant:{type:String,required:!1,default:"standard"},modelValue:{type:String,required:!1,default:null},property:{type:String,required:!1,default:"label"},translations:{type:Array,required:!1,default:()=>[]},buttonColor:{type:String,required:!1,default:v.Primary},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue","update:translations"],setup(e,{emit:a}){const{languages:u}=le(),{getColors:l}=be(),d=i(!1),{actualParts:s,edit:t,save:m}=Te({modelValue:()=>e.translations,fromValue:o=>o??[],toValue:o=>o,emit:o=>a("update:translations",o)}),c=l(v.Light),ee=l(v.Dark),ae=se(()=>e.disabled?{"--fs-translate-field-color":c.dark}:{"--fs-translate-field-color":ee.base}),te=o=>{if(!s.value)return"";const p=s.value.find(T=>T.languageCode===o);return!p||!p[e.property]?"":p[e.property]??""},ne=(o,p)=>{if(!s.value){s.value=[{languageCode:o,[e.property]:p}];return}const T=s.value.find(oe=>oe.languageCode===o);T?T[e.property]=p:s.value.push({languageCode:o,[e.property]:p})},re=()=>{d.value=!1,e.disabled||m()};return ie(d,o=>{o&&t()}),{props:e,actualTranslations:s,ColorEnum:v,languages:u,dialog:d,style:ae,getTranslation:te,setTranslation:ne,onSubmit:re}}});function Fe(e,a,u,l,d,s){return b(),k(h,null,[n(y,de({disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":a[1]||(a[1]=t=>e.$emit("update:modelValue",t))},e.$attrs),ue({append:r(()=>[n(X,{height:"100%",style:{},prependIcon:e.props.buttonPrependIcon,appendIcon:e.props.buttonAppendIcon,variant:e.props.buttonVariant,color:e.props.buttonColor,onClick:a[0]||(a[0]=t=>e.dialog=!0)},null,8,["prependIcon","appendIcon","variant","color"]),I(e.$slots,"append")]),_:2},[E(e.$slots,(t,m)=>({name:m,fn:r(c=>[I(e.$slots,m,pe(me(c)))])}))]),1040,["disabled","modelValue"]),n(W,{title:e.$tr("translate-text-area.title","Handle translations"),submitButtonColor:e.props.buttonColor,"onClick:submitButton":e.onSubmit,modelValue:e.dialog,"onUpdate:modelValue":a[2]||(a[2]=t=>e.dialog=t)},{body:r(()=>[n(w,{gap:"32px"},{default:r(()=>[n(y,{label:e.$tr("ui.common.default-value","Default value"),disabled:!0,rows:e.$attrs.rows,modelValue:e.props.modelValue},null,8,["label","rows","modelValue"]),n(w,{gap:"20px"},{default:r(()=>[(b(!0),k(h,null,E(e.languages,(t,m)=>(b(),U(y,{disabled:e.props.disabled,key:m,modelValue:e.getTranslation(t.code),rows:e.$attrs.rows,"onUpdate:modelValue":c=>e.setTranslation(t.code,c)},{label:r(()=>[n(x,{wrap:!1,align:"center-left"},{default:r(()=>[n(_,{font:"text-overline",style:fe(e.style)},{default:r(()=>[B(q(e.$tr("translate-field.translate-in","Translate in {0}",t.label)),1)]),_:2},1032,["style"]),n(Z,null,{default:r(()=>[B(q(t.icon),1)]),_:2},1024)]),_:2},1024)]),_:2},1032,["disabled","modelValue","rows","onUpdate:modelValue"]))),128))]),_:1})]),_:1})]),_:1},8,["title","submitButtonColor","onClick:submitButton","modelValue"])],64)}const f=D(Ve,[["render",Fe]]),ye=A({name:"TranslateTextAreaVariations",setup(){const e=i(null),a=i([]),u=i("Hello there"),l=i([{languageCode:"fr-FR",label:"Bonjour ici"}]),d=i("General Kenobi"),s=i([]);return{translations1:a,translations2:l,translations3:s,value1:e,value2:u,value3:d}}});function we(e,a,u,l,d,s){return b(),U(w,null,{default:r(()=>[n(f,{label:e.$tr("ui.examples.translation","Translation"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=t=>e.value1=t),translations:e.translations1,"onUpdate:translations":a[1]||(a[1]=t=>e.translations1=t),rows:4},null,8,["label","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.required-translation-with-description","Required translation, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,autoGrow:!1,modelValue:e.value2,"onUpdate:modelValue":a[2]||(a[2]=t=>e.value2=t),translations:e.translations2,"onUpdate:translations":a[3]||(a[3]=t=>e.translations2=t)},null,8,["label","description","modelValue","translations"]),n($),n(f,{label:e.$tr("ui.examples.disabled-translation-with-description","Disabled translation, with description"),description:e.$tr("ui.examples.description","description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":a[4]||(a[4]=t=>e.value3=t),translations:e.translations3,"onUpdate:translations":a[5]||(a[5]=t=>e.translations3=t)},null,8,["label","description","modelValue","translations"])]),_:1})}const $e=D(ye,[["render",we]]),Ce=`<template>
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
`;ce();const{expect:C,fn:De,screen:R}=__STORYBOOK_MODULE_TEST__,Ua={title:"Shared/Components/Input fields/TranslateTextArea",component:f,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},S={args:{label:"Translated text",modelValue:"Hello there"}},g={render:()=>Q($e),parameters:{controls:{disable:!0},docs:{source:{code:Ce}}}},V={render:()=>Q(qe),parameters:{controls:{disable:!0},docs:{source:{code:Ae}}}},F={args:{label:"Translated text",modelValue:"Hello",translations:[{languageCode:"fr-FR",label:"Bonjour"}],"onUpdate:translations":De()},play:async({canvasElement:e,userEvent:a,args:u})=>{const l=()=>a.click(e.querySelector(".mdi-translate").closest("button, .fs-button"));await l(),await a.type((await R.findAllByDisplayValue("Bonjour"))[0]," !"),await a.click(await R.findByRole("button",{name:"Cancel"})),await C(u["onUpdate:translations"]).not.toHaveBeenCalled(),await C(u.translations).toEqual([{languageCode:"fr-FR",label:"Bonjour"}]),await l(),await C((await R.findAllByDisplayValue("Bonjour"))[0]).toBeVisible()}},xa=["Default","Variations","Rules","CancelKeepsTranslations"];var H,j,L;S.parameters={...S.parameters,docs:{...(H=S.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(M=(G=V.parameters)==null?void 0:G.docs)==null?void 0:M.source}}};var N,J,Y;F.parameters={...F.parameters,docs:{...(N=F.parameters)==null?void 0:N.docs,source:{originalSource:`{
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
}`,...(Y=(J=F.parameters)==null?void 0:J.docs)==null?void 0:Y.source}}};export{F as CancelKeepsTranslations,S as Default,V as Rules,g as Variations,xa as __namedExportsOrder,Ua as default};
