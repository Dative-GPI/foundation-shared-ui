import{ac as b,r as l,c as w,ah as S,ai as R,aj as H,aw as K,ak as i,m as L,ao as V,at as T,au as N,av as j,b as o,ap as z,aq as A,A as U}from"./iframe-BWkz3moe.js";import B from"./FSTextField-Bu7t3PY8.js";import{_ as E}from"./FSButton-BWu-75nM.js";import{u as I,C as F}from"./useColors-BZLP6eyM.js";import{F as G}from"./FSCol-DNgwMTem.js";import{_ as u}from"./FSDivider-zmN1rgDI.js";import{T as O}from"./rules-ChfIfp38.js";import{_ as J}from"./FSForm-CDdtGDyN.js";import{_ as M}from"./FSRow-BVT90Aq6.js";import{_ as Q}from"./FSText-C8cGhKZA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-CxnwP1z-.js";import"./transition-Du38m7OC.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./density-D00MT1Gd.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./intersectionObserver-C_gYZRgl.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bd-Te2RF.js";import"./css-DthV2IIm.js";import"./FSRouterLink-BKlGeId2.js";import"./FSIcon-DylxsUMw.js";import"./FSCard-x9TF_mlB.js";import"./VProgressCircular-7Xm89zxN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-CJGUn6gZ.js";import"./times-CqUFey1a.js";import"./useDateFormat-8_gO0fd2.js";import"./startOfDay-C4pDH4rb.js";const W=b({name:"FSPasswordField",components:{FSTextField:B,FSButton:E},props:{modelValue:{type:String,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{getColors:r}=I(),a=r(F.Light),n=r(F.Dark),t=l(!0),p=w(()=>e.disabled?{"--fs-password-field-cursor":"default","--fs-password-field-color":a.dark,"--fs-password-field-hover-color":a.dark}:{"--fs-password-field-cursor":"pointer","--fs-password-field-color":n.base,"--fs-password-field-hover-color":n.dark}),s=w(()=>t.value?"password":"text"),m=w(()=>t.value?"mdi-eye-off-outline":"mdi-eye-outline");return{props:e,ColorEnum:F,type:s,icon:m,style:p,onToggle:()=>{e.disabled||(t.value=!t.value)}}}});function X(e,r,a,n,t,p){return V(),R(B,L({type:e.type,disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),H({"append-inner":i(()=>[o(E,{variant:"icon",disabled:e.props.disabled,color:e.ColorEnum.Dark,icon:e.icon,onClick:e.onToggle},null,8,["disabled","color","icon","onClick"]),T(e.$slots,"append-inner")]),_:2},[K(e.$slots,(s,m)=>({name:m,fn:i($=>[T(e.$slots,m,N(j($)))])}))]),1040,["type","disabled","modelValue"])}const d=S(W,[["render",X]]),Y=b({name:"PasswordFieldVariations",setup(){const e=l(null),r=l("Hello there"),a=l("General Kenobi");return{value1:e,value2:r,value3:a}}});function Z(e,r,a,n,t,p){return V(),R(G,null,{default:i(()=>[o(d,{label:e.$tr("ui.examples.password","Password"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.required-password-with-description","Required password, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","description","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.disabled-password-with-description","Disabled password, with description"),description:e.$tr("ui.examples.disabled-description","Disabled description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","description","modelValue"])]),_:1})}const _=S(Y,[["render",Z]]),ee=`<template>
  <FSCol>
    <FSPasswordField
      :label="$tr('ui.examples.password', 'Password')"
      v-model="value1"
    />
    <FSDivider />
    <FSPasswordField
      :label="$tr('ui.examples.required-password-with-description', 'Required password, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      v-model="value2"
    />
    <FSDivider />
    <FSPasswordField
      :label="$tr('ui.examples.disabled-password-with-description', 'Disabled password, with description')"
      :description="$tr('ui.examples.disabled-description', 'Disabled description')"
      :disabled="true"
      v-model="value3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "PasswordFieldVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref("Hello there");
    const value3 = ref("General Kenobi");

    return {
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,re=b({name:"PasswordFieldRules",setup(){const e=l(!1),r=l(""),a=l(""),n=l("");return{TextRules:O,valid:e,value1:r,value2:a,value3:n}}});function se(e,r,a,n,t,p){return V(),R(J,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=s=>e.valid=s)},{default:i(()=>[o(G,null,{default:i(()=>[o(M,null,{default:i(()=>[o(Q,null,{default:i(()=>[z(" Form validity: "+A(e.valid??"false"),1)]),_:1})]),_:1}),o(u),o(d,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","rules","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","rules","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const oe=S(re,[["render",se]]),ae=`<template>
  <FSForm
    v-model="valid"
  >
    <FSCol>
      <FSRow>
        <FSText>
          Form validity: {{ valid ?? "false" }}
        </FSText>
      </FSRow>
      <FSDivider />
      <FSPasswordField
        :label="$tr('ui.examples.rules-required-min-10-characters', 'Rules: required & min 10 characters')"
        :rules="[TextRules.required(), TextRules.min(10)]"
        :required="true"
        v-model="value1"
      />
      <FSDivider />
      <FSPasswordField
        :label="$tr('ui.examples.rules-max-10-characters', 'Rules: max 10 characters')"
        :rules="[TextRules.max(10)]"
        :required="true"
        v-model="value2"
      />
      <FSDivider />
      <FSPasswordField
        :label="$tr('ui.examples.rules-required-min-10-characters-at', 'Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit')"
        :rules="[TextRules.required(), TextRules.min(10), TextRules.special(), TextRules.uppercase(), TextRules.lowercase(), TextRules.digit()]"
        :required="true"
        v-model="value3"
      />
    </FSCol>
  </FSForm>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { TextRules } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "PasswordFieldRules",
  setup() {
    const valid = ref(false);
    const value1 = ref("");
    const value2 = ref("");
    const value3 = ref("");

    return {
      TextRules,
      valid,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,Ze={title:"Shared/Components/Input fields/PasswordField",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={args:{label:"Password"}},f={render:()=>U(_),parameters:{controls:{disable:!0},docs:{source:{code:ee}}}},v={render:()=>U(oe),parameters:{controls:{disable:!0},docs:{source:{code:ae}}}},_e=["Default","Variations","Rules"];var g,P,q;c.parameters={...c.parameters,docs:{...(g=c.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Password"
  }
}`,...(q=(P=c.parameters)==null?void 0:P.docs)==null?void 0:q.source}}};var h,C,D;f.parameters={...f.parameters,docs:{...(h=f.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(PasswordFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldVariationsSource } } }
}`,...(D=(C=f.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var x,k,y;v.parameters={...v.parameters,docs:{...(x=v.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(PasswordFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldRulesSource } } }
}`,...(y=(k=v.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};export{c as Default,v as Rules,f as Variations,_e as __namedExportsOrder,Ze as default};
