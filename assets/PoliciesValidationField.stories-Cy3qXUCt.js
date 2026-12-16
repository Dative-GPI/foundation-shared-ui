var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var t=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{aa as $,af as P,S as L,ak as R,ap as b,al as y,an as a,aq as C,F as E,ar as s,b as r}from"./iframe-DroBzPkr.js";import{a as k}from"./properties-BMq2UD_t.js";import{F as m}from"./FSCol-Dz7iMIFH.js";import{_ as d}from"./FSRow-BGc1z4Ma.js";import{F as p}from"./FSCheckbox-CM3LNM8q.js";import{_ as c}from"./FSButton-Dl3kH6aE.js";import{F as u}from"./FSLoader-DTQnvU58.js";import{C as A}from"./composableFactory-DJsn40CW.js";import{G as T}from"./base-CmdGny12.js";import{u as w}from"./useFiles-RXBz78et.js";import{C as B}from"./useColors-C-alLrGn.js";import{c as N}from"./rules-Dqf5-uXf.js";import{_ as U}from"./FSForm-BpDdaU9P.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./FSSpan-Cw5dnHah.js";import"./useSlots-DgjIzSMg.js";import"./useRules-CIlIEWKU.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BAEZ-wst.js";import"./VSelectionControl-BcS10KKh.js";import"./density-BKysrYra.js";import"./index-Dx5SifRc.js";import"./VLabel-D81aA4U9.js";import"./VInput-B2Dw3prb.js";import"./index-DAqgCEPG.js";import"./transition-D8RmgN6H.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./elevation-137tbTUW.js";import"./useAppAuthToken-BXWxVTjz.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-Aaf67y1H.js";import"./times-CqUFey1a.js";import"./useDateFormat-Czydfr7V.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class q{constructor(e){t(this,"id");t(this,"privacyPolicyId");t(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class O extends q{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,_={...$.addCustom("getCurrent",o=>o.get(M()),o=>new O(o))},D=A.custom(_.getCurrent),W=P({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:u},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=w();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:N,ColorEnum:B,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,j){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:a(()=>[r(u,{variant:"field"}),r(u,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:a(()=>[r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:a(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(W,[["render",Y]]),Mo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>P({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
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
