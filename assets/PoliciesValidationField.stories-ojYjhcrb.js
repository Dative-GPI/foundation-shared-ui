var V=Object.defineProperty;var h=(o,e,i)=>e in o?V(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var a=(o,e,i)=>h(o,typeof e!="symbol"?e+"":e,i);import{a$ as L,aa as S,R as $,ag as R,al as b,ah as y,aj as t,am as C,F as E,an as k,ao as s,b as r}from"./iframe-BaLUPea1.js";import{a as A}from"./properties-Qw-O9fbT.js";import{F as m}from"./FSCol-dFQJg_tX.js";import{F as d}from"./FSRow-DEtD5hfe.js";import{F as p}from"./FSCheckbox-xRO4DLnd.js";import{F as c}from"./FSButton-4CHE5SBg.js";import{F as T}from"./FSLoader-BCE0Ug7E.js";import{C as N}from"./composableFactory-BGKFFg4n.js";import{G as w}from"./base-CmdGny12.js";import{u as B}from"./useFiles-CM4OD746.js";import{C as U}from"./useColors-DQuKylj3.js";import{e as O}from"./rules-BjjDx6b4.js";import{F as q}from"./FSForm-DG8pz-TT.js";import"./preload-helper-Dp1pzeXC.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./transition-BGx4dyRK.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./elevation-C_ATaTfY.js";import"./useAppAuthToken-DaYE9mXo.js";import"./time-mwo0bXzl.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-flvU9vn1.js";import"./startOfDay-C4pDH4rb.js";import"./forwardRefs-C-GTDzx5.js";class G{constructor(e){a(this,"id");a(this,"privacyPolicyId");a(this,"generalConditionsId");this.id=e.id,this.privacyPolicyId=e.privacyPolicyId,this.generalConditionsId=e.generalConditionsId}}class M extends G{constructor(e){super(e)}}const j=()=>`${w()}/legal-informations`,D=()=>`${j()}/current`,W={...L.addCustom("getCurrent",o=>o.get(D()),o=>new M(o))},Y=N.custom(W.getCurrent),z=S({name:"FSPoliciesValidationField",components:{FSCol:m,FSRow:d,FSCheckbox:p,FSButton:c,FSLoader:T},props:{generalConditions:{type:Boolean,required:!1},privacyPolicy:{type:Boolean,required:!1}},emits:["update:generalConditions","update:privacyPolicy"],setup(o){const{fetch:e,entity:i,fetching:g}=Y(),{downloadFile:f}=B();return $(()=>{e()}),{props:o,legalInformation:i,ToggleRules:O,ColorEnum:U,fetching:g,downloadFile:f}}});function H(o,e,i,g,f,J){const F=k("FSLoader");return s(),b(E,null,[o.fetching?(s(),y(m,{key:0},{default:t(()=>[r(F,{variant:"field"}),r(F,{variant:"field"})]),_:1})):C("",!0),o.legalInformation?(s(),y(m,{key:1},{default:t(()=>[r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.generalConditions,"onUpdate:modelValue":e[0]||(e[0]=n=>o.$emit("update:generalConditions",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.general-conditions-of-use","general conditions of use"),color:o.ColorEnum.Primary,onClick:e[1]||(e[1]=n=>o.downloadFile(o.legalInformation.generalConditionsId))},null,8,["label","color"])]),_:1}),r(d,{align:"center-left",gap:"4px"},{default:t(()=>[r(p,{label:o.$tr("ui.registration.i-have-read-and-understand","I have read and understand the"),rules:[o.ToggleRules.required()],modelValue:o.props.privacyPolicy,"onUpdate:modelValue":e[2]||(e[2]=n=>o.$emit("update:privacyPolicy",n))},null,8,["label","rules","modelValue"]),r(c,{variant:"icon",label:o.$tr("ui.registration.privacy-policy","privacy policy"),color:o.ColorEnum.Primary,onClick:e[3]||(e[3]=n=>o.downloadFile(o.legalInformation.privacyPolicyId))},null,8,["label","color"])]),_:1})]),_:1})):C("",!0)],64)}const u=R(z,[["render",H]]),Do={title:"Shared/Components/PoliciesValidationField",component:u,tags:["autodocs"],argTypes:{...A(u)}},l={args:{generalConditions:!1,privacyPolicy:!1},render:o=>S({components:{FSPoliciesValidationField:u,FSForm:q},inheritAttrs:!1,setup(){return{args:o}},template:`
        <FSForm height="500px">
          <FSPoliciesValidationField
            v-model:generalConditions="args.generalConditions"
            v-model:privacyPolicy="args.privacyPolicy"
          />
        </FSForm>
      `})},Wo=["PoliciesValidationField"];var v,I,P;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(P=(I=l.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};export{l as PoliciesValidationField,Wo as __namedExportsOrder,Do as default};
