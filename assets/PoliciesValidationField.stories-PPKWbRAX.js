var S=Object.defineProperty;var $=(o,e,i)=>e in o?S(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>$(o,typeof e!="symbol"?e+"":e,i);import{a$ as V,af as P,R as h,ag as L,al as R,ah as F,aj as t,am as y,F as b,an as E,ao as s,b as r}from"./iframe-Mi2eNX2m.js";import{a as k}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSCol-BOD_w1bJ.js";import{F as d}from"./FSRow-DwHOXwQy.js";import{F as p}from"./FSCheckbox-DJYKeBtY.js";import{F as c}from"./FSButton-AWxWEMZe.js";import{F as A}from"./FSLoader-Bh-xRumn.js";import{C as T}from"./composableFactory-BBkt5JTg.js";import{G as N}from"./base-CmdGny12.js";import{u as w}from"./useFiles-VIJ9j0xk.js";import{C as B}from"./useColors-ID7wYEyi.js";import{e as U}from"./rules-BEFElvYU.js";import{F as O}from"./FSForm-CD6mJN76.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./density-DwCNQOys.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./FSRouterLink-rgKTqnzA.js";import"./FSText-nAnQandJ.js";import"./FSCard-Bi3yHnRH.js";import"./VProgressCircular-BxvNHW1P.js";import"./intersectionObserver-CjPH3Pov.js";import"./elevation-DkMsEqSF.js";import"./useAppAuthToken-DCeUWmCy.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-0wJUjE-G.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class q{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class G extends q{constructor(e){super(e)}}const M=()=>`${N()}/legal-informations`,j=()=>`${M()}/current`,D={...V.addCustom("getCurrent",o=>o.get(j()),o=>new G(o))},W=T.custom(D.getCurrent),Y=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:A},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(){const{fetch:o,entity:e,fetching:i}=W(),{downloadFile:g}=w();return h(()=>{o()}),{legalInformation:e,ToggleRules:U,ColorEnum:B,fetching:i,downloadFile:g}}});function z(o,e,i,g,H,J){const f=E("FSLoader");return s(),R(b,null,[o.fetching?(s(),F(m,{key:0},{default:t(()=>[r(f,{variant:"field"}),r(f,{variant:"field"})]),_:1})):y("",!0),o.legalInformation?(s(),F(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):y("",!0)],64)}const u=L(Y,[["render",z]]),jo={title:"Shared/Components/PoliciesValidationField",component:u,tags:["autodocs"],argTypes:{...k(u)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:u,FSForm:O},inheritAttrs:!1,setup(){return{args:o}},template:`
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
