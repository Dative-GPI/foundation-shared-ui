var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{a_ as $,aa as S,R as L,ag as R,al as b,ah as y,aj as t,am as C,F as E,an as s,b as r}from"./iframe-B-aTjdgU.js";import{a as k}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSCol-CbFaK-Y1.js";import{F as d}from"./FSRow-CA_gLnG8.js";import{F as p}from"./FSCheckbox-DFocgNdJ.js";import{F as u}from"./FSButton-CnMC0QuD.js";import{F as c}from"./FSLoader-DZ-LUQqf.js";import{C as A}from"./composableFactory-Cvrq7u9E.js";import{G as T}from"./base-CmdGny12.js";import{u as N}from"./useFiles-DcZLlcS_.js";import{C as w}from"./useColors-CjhsT2PJ.js";import{e as B}from"./rules-DI93F40R.js";import{F as U}from"./FSForm-zbBMr3d-.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./elevation-CvGBrAyr.js";import"./useAppAuthToken-DBUnenEz.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-ZPr8rFgC.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class O{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class q extends O{constructor(e){super(e)}}const G=()=>`${T()}/legal-informations`,M=()=>`${G()}/current`,j={...$.addCustom("getCurrent",o=>o.get(M()),o=>new q(o))},D=A.custom(j.getCurrent),W=S({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:u,FSLoader:c},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:f}=D(),{downloadFile:F}=N();return L(()=>{e()}),{props:o,legalInformation:i,ToggleRules:B,ColorEnum:w,fetching:f,downloadFile:F}}});function Y(o,e,i,f,F,z){return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:t(()=>[r(c,{variant:"field"}),r(c,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(u,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(u,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const g=R(W,[["render",Y]]),Mo={title:"Shared/Components/PoliciesValidationField",component:g,tags:["autodocs"],argTypes:{...k(g)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>S({components:{FSPoliciesValidationField:g,FSForm:U},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},jo=["PoliciesValidationField"];var v,I,P;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as PoliciesValidationField,jo as __namedExportsOrder,Mo as default};
