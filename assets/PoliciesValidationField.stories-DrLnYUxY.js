var S=Object.defineProperty;var V=(o,e,i)=>e in o?S(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>V(o,typeof e!="symbol"?e+"":e,i);import{aZ as $,ad as P,R as h,ae as L,aj as R,af as F,ah as t,ak as y,F as b,al as E,am as s,b as r}from"./iframe-DXtIDDGi.js";import{a as k}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSCol-Xbj7V-5e.js";import{F as d}from"./FSRow-BXvpFw5b.js";import{F as p}from"./FSCheckbox-B9B1ZIkD.js";import{F as c}from"./FSButton-k88LjDrh.js";import{F as A}from"./FSLoader-BTXtLmr3.js";import{C as T}from"./composableFactory-BFCuaLUG.js";import{G as N}from"./base-CmdGny12.js";import{u as w}from"./useFiles-BIA1BoSE.js";import{C as B}from"./useColors-DbidNPa-.js";import{e as U}from"./rules-CxxbxMpd.js";import{F as O}from"./FSForm-8dKsJ5yc.js";import"./preload-helper-Dp1pzeXC.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./useRules-A47m6nC8.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./density-DjRrwrpK.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./elevation-BvyDh-WW.js";import"./useAppAuthToken-BVY363Lb.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-TEzOQ1Eo.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class q{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class G extends q{constructor(e){super(e)}}const M=()=>`${N()}/legal-informations`,j=()=>`${M()}/current`,D={...$.addCustom("getCurrent",o=>o.get(j()),o=>new G(o))},W=T.custom(D.getCurrent),Y=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:A},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(){const{fetch:o,entity:e,fetching:i}=W(),{downloadFile:g}=w();return h(()=>{o()}),{legalInformation:e,ToggleRules:U,ColorEnum:B,fetching:i,downloadFile:g}}});function Z(o,e,i,g,z,H){const f=E("FSLoader");return s(),R(b,null,[o.fetching?(s(),F(m,{key:0},{default:t(()=>[r(f,{variant:"field"}),r(f,{variant:"field"})]),_:1})):y("",!0),o.legalInformation?(s(),F(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.$props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):y("",!0)],64)}const u=L(Y,[["render",Z]]),jo={title:"Shared/Components/PoliciesValidationField",component:u,tags:["autodocs"],argTypes:{...k(u)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:u,FSForm:O},inheritAttrs:!1,setup(){return{args:o}},template:`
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
