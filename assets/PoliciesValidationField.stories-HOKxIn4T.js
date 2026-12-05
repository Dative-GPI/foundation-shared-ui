var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var t=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{a$ as $,ag as S,R as L,ah as R,am as b,ai as y,ak as a,an as C,F as E,ao as s,b as r}from"./iframe-ChWg1bO0.js";import{a as k}from"./properties-Bh9z9y1n.js";import{F as m}from"./FSCol-COe1NFk4.js";import{_ as d}from"./FSRow-BXp5ti0G.js";import{F as p}from"./FSCheckbox-CIwd1V_q.js";import{_ as c}from"./FSButton-BMjJkItZ.js";import{F as u}from"./FSLoader-g1qUD_xw.js";import{C as A}from"./composableFactory-_-_URc74.js";import{G as T}from"./base-CmdGny12.js";import{u as w}from"./useFiles-DgtapfAg.js";import{C as B}from"./useColors-is7B3m9j.js";import{c as N}from"./rules-3TlnW5Z2.js";import{_ as U}from"./FSForm-DmO5aen-.js";import"./preload-helper-Dp1pzeXC.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSText-jFLrOBk9.js";import"./FSCard-B5u5-E6q.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./elevation-DiSDk9It.js";import"./useAppAuthToken-CQBWLJw3.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-DkL-iQgg.js";import"./times-CqUFey1a.js";import"./useDateFormat-iX-7WsXn.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class O{constructor(e){t(this,"id");t(this,"privacyPolicyId");t(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class q extends O{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new q(o))},D=A.custom(_.getCurrent),W=S({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=w();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:B,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,j){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:a(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:a(()=>[r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(W,[["render",Y]]),Mo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>S({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},_o=["PoliciesValidationField"];var v,I,P;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as PoliciesValidationField,_o as __namedExportsOrder,Mo as default};
