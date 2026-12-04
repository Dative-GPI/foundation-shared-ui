var S=Object.defineProperty;var V=(o,e,i)=>e in o?S(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>V(o,typeof e!="symbol"?e+"":e,i);import{aZ as $,ad as P,R as h,ae as L,aj as R,af as F,ah as t,ak as y,F as b,al as E,am as s,b as r}from"./iframe-Bns9NQvz.js";import{a as k}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSCol-BisTvxip.js";import{F as d}from"./FSRow-BXtkxrak.js";import{F as p}from"./FSCheckbox-DD0P6lia.js";import{F as c}from"./FSButton-Cxf3xCJ4.js";import{F as A}from"./FSLoader-BpePMl0Q.js";import{C as T}from"./composableFactory-rf5m9pV5.js";import{G as N}from"./base-CmdGny12.js";import{u as w}from"./useFiles-B6JcN-Kz.js";import{C as B}from"./useColors-DMslDC7c.js";import{e as U}from"./rules-4V9-SyZH.js";import{F as O}from"./FSForm-BJsscwr4.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./useRules-DOLDUG5s.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./density-Ck3Cgj2J.js";import"./index-CkJBgXCJ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./elevation--aePn05g.js";import"./useAppAuthToken-CGnxABCm.js";import"./time-DGc2y0A7.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-BvjdjJ-Q.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class q{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class G extends q{constructor(e){super(e)}}const M=()=>`${N()}/legal-informations`,j=()=>`${M()}/current`,D={...$.addCustom("getCurrent",o=>o.get(j()),o=>new G(o))},W=T.custom(D.getCurrent),Y=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:A},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(){const{fetch:o,entity:e,fetching:i}=W(),{downloadFile:g}=w();return h(()=>{o()}),{legalInformation:e,ToggleRules:U,ColorEnum:B,fetching:i,downloadFile:g}}});function Z(o,e,i,g,z,H){const f=E("FSLoader");return s(),R(b,null,[o.fetching?(s(),F(m,{key:0},{default:t(()=>[r(f,{variant:"field"}),r(f,{variant:"field"})]),_:1})):y("",!0),o.legalInformation?(s(),F(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):y("",!0)],64)}const u=L(Y,[["render",Z]]),jo={title:"Shared/Components/PoliciesValidationField",component:u,tags:["autodocs"],argTypes:{...k(u)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:u,FSForm:O},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},Do=["PoliciesValidationField"];var C,v,I;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(I=(v=l.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};export{l as PoliciesValidationField,Do as __namedExportsOrder,jo as default};
