var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var t=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{ab as $,ai as S,U as L,an as b,as as R,ao as y,aq as a,at as C,F as E,au as s,b as r}from"./iframe-BZsqeLBb.js";import{a as k}from"./properties-BMq2UD_t.js";import{F as m}from"./FSCol-8MuK0pJp.js";import{_ as d}from"./FSRow-vPS4VLa_.js";import{F as p}from"./FSCheckbox-DMLQo9QW.js";import{_ as c}from"./FSButton-2XzYpCLq.js";import{F as u}from"./FSLoader-BpOhitlN.js";import{C as A}from"./composableFactory-BIR6QH2K.js";import{G as T}from"./base-CmdGny12.js";import{u as w}from"./useFiles-KAJ15y5z.js";import{C as B}from"./useColors-DeJ_VLVt.js";import{c as N}from"./rules-B4RtoUUa.js";import{_ as U}from"./FSForm-DBSnBOCa.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./density-C-i1mD14.js";import"./index-vtpbm-lE.js";import"./VLabel-C_FSsjRk.js";import"./VInput-BjY9aN0e.js";import"./index-CcIoK1Hz.js";import"./transition-C0CBrYGi.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSText-DdvOEDfn.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./elevation-Bw2bGvmO.js";import"./useAppAuthToken-tkfzcn-n.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-C2drMeIx.js";import"./times-CqUFey1a.js";import"./useDateFormat-CYsAyulJ.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class q{constructor(e){t(this,"id");t(this,"privacyPolicyId");t(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class O extends q{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new O(o))},D=A.custom(_.getCurrent),W=S({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=w();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:B,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,j){return s(),R(E,null,[o.fetching?(s(),y(m,{key:0},{default:a(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:a(()=>[r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=b(W,[["render",Y]]),_o={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>S({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},Do=["PoliciesValidationField"];var v,I,P;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    generalConditions: false,
    privacyPolicy: false
  },
  render: (args) =>
    defineComponent({
      components: { 
        FSPoliciesValidationField,
        FSForm
      },
      inheritAttrs: false,
      setup() {
        return { args };
      },
      template: \`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      \`,
    }),
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as PoliciesValidationField,Do as __namedExportsOrder,_o as default};
