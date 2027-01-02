var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{ag as $,ap as S,V as L,aw as R,aB as b,ax as y,az as t,aC as C,F as E,aD as s,b as r}from"./iframe-DE0PSNpF.js";import{a as k}from"./properties-BMq2UD_t.js";import{F as m}from"./FSCol-SFln5q6S.js";import{_ as d}from"./FSRow-4-fufKzE.js";import{F as p}from"./FSCheckbox-D7zG8xv_.js";import{_ as c}from"./FSButton-C8y4Fd45.js";import{F as u}from"./FSLoader-oD3FVGdl.js";import{C as w}from"./composableFactory-C5I9e1F_.js";import{G as A}from"./base-CmdGny12.js";import{u as B}from"./useFiles-e8wDUa2C.js";import{C as T}from"./useColors-Fl1lmcuN.js";import{c as N}from"./rules-DTgju45E.js";import{_ as U}from"./FSForm-B_CK4I8b.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./elevation-DGIbz1Az.js";import"./useAppAuthToken-CG3T0r92.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";import"./forwardRefs-C-GTDzx5.js";class O{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class q extends O{constructor(e){super(e)}}const G=()=>`${A()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new q(o))},D=w.custom(_.getCurrent),z=S({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=B();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:T,fetching:f,downloadFile:F}}});function W(o,e,i,f,F,Y){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:t(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(z,[["render",W]]),Oo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>S({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},qo=["PoliciesValidationField"];var v,I,P;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as PoliciesValidationField,qo as __namedExportsOrder,Oo as default};
