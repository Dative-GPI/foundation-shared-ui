var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var t=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{a$ as $,ag as P,S as L,ah as R,am as b,ai as y,ak as a,an as C,F as E,ao as s,b as r}from"./iframe-BjKqRKjf.js";import{a as k}from"./properties-Bh9z9y1n.js";import{F as m}from"./FSCol-CCdNWctZ.js";import{_ as d}from"./FSRow-db5Savue.js";import{F as p}from"./FSCheckbox-Dpwr0o8F.js";import{_ as c}from"./FSButton-C7hepGYw.js";import{F as u}from"./FSLoader-DTUki_Gf.js";import{C as A}from"./composableFactory-Ej_dOVWv.js";import{G as T}from"./base-CmdGny12.js";import{u as w}from"./useFiles-M3IQtU5-.js";import{C as B}from"./useColors-8Q79w0Aq.js";import{c as N}from"./rules-CAloxzh3.js";import{_ as U}from"./FSForm-DdjKxDAd.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./density-DFlYXXFG.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./index-DLxzKD-b.js";import"./transition-DYJ_HvHG.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSText-59EQn7HA.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./elevation-hXkfG4lr.js";import"./useAppAuthToken-CswtcN0c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BsLgJyQW.js";import"./times-CqUFey1a.js";import"./useDateFormat-k403Fmas.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class O{constructor(e){t(this,"id");t(this,"privacyPolicyId");t(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class q extends O{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new q(o))},D=A.custom(_.getCurrent),W=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=w();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:B,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,j){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:a(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:a(()=>[r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(W,[["render",Y]]),Mo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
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
