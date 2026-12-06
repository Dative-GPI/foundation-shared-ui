var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var t=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{a$ as $,ag as P,S as L,ah as R,am as b,ai as y,ak as a,an as C,F as E,ao as s,b as r}from"./iframe-DbScePhi.js";import{a as k}from"./properties-Bh9z9y1n.js";import{F as m}from"./FSCol-CKZq2EvR.js";import{_ as d}from"./FSRow-KxCttluq.js";import{F as p}from"./FSCheckbox-BSVS-zvf.js";import{_ as c}from"./FSButton-NYV3j1zR.js";import{F as u}from"./FSLoader-CwWJAzCZ.js";import{C as A}from"./composableFactory-P9GjfhWc.js";import{G as T}from"./base-CmdGny12.js";import{u as w}from"./useFiles-D5heU5lR.js";import{C as B}from"./useColors-DZetX1di.js";import{c as N}from"./rules-Bf0pp-qp.js";import{_ as U}from"./FSForm-5COpHD18.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSIcon-wxqPtTHy.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./VSelectionControl-C1HjXDoT.js";import"./density-DMBPOIZc.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./VInput-DVgxgI8E.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./FSRouterLink-TpoWe-yy.js";import"./FSText-DzRySWY-.js";import"./FSCard-BBWKVJLI.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";import"./elevation-BrfciMWJ.js";import"./useAppAuthToken-BZFx7vc7.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DEkBnwBe.js";import"./times-CqUFey1a.js";import"./useDateFormat-Dndz8Bor.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class O{constructor(e){t(this,"id");t(this,"privacyPolicyId");t(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class q extends O{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new q(o))},D=A.custom(_.getCurrent),W=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=w();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:B,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,j){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:a(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:a(()=>[r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(W,[["render",Y]]),Mo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},_o=["PoliciesValidationField"];var v,S,I;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(I=(S=l.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};export{l as PoliciesValidationField,_o as __namedExportsOrder,Mo as default};
