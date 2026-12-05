import{aa as b,r as l,c as F,af as S,ag as R,ah as H,au as K,ai as i,m as L,am as V,ar as T,as as N,at as z,b as o,an as A,ao as I,A as U}from"./iframe-D66aMssq.js";import B from"./FSTextField-DKepci-n.js";import{_ as E}from"./FSButton-BqXFFlkY.js";import{u as O,C as w}from"./useColors-CBh8UXXb.js";import{F as G}from"./FSCol-ZQsvlvlu.js";import{_ as u}from"./FSDivider-DiXOndBM.js";import{T as j}from"./rules-Csss6XH9.js";import{_ as J}from"./FSForm-Bjtg0hzM.js";import{_ as M}from"./FSRow-lMkV5MGu.js";import{_ as Q}from"./FSText-DuJMK2v2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-Db74vm8i.js";import"./FSSpan-5ne5ewzW.js";import"./useBreakpoints-DA4C5BU1.js";import"./useSlots-DYTPHP8z.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./density-Dpw5K7Y6.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./intersectionObserver-DmWHhma8.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3D3jRU_.js";import"./css-CSYD2b8o.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSIcon-BOKikhNu.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BzVpobQm.js";import"./times-CqUFey1a.js";import"./useDateFormat-BxK8G8Bb.js";import"./startOfDay-C4pDH4rb.js";const W=b({name:"FSPasswordField",components:{FSTextField:B,FSButton:E},props:{modelValue:{type:String,required:!1,default:null},disabled:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{getColors:r}=O(),a=r(w.Light),n=r(w.Dark),t=l(!0),p=F(()=>e.disabled?{"--fs-password-field-cursor":"default","--fs-password-field-color":a.dark,"--fs-password-field-hover-color":a.dark}:{"--fs-password-field-cursor":"pointer","--fs-password-field-color":n.base,"--fs-password-field-hover-color":n.dark}),s=F(()=>t.value?"password":"text"),m=F(()=>t.value?"mdi-eye-off-outline":"mdi-eye-outline");return{props:e,ColorEnum:w,type:s,icon:m,style:p,onToggle:()=>{e.disabled||(t.value=!t.value)}}}});function X(e,r,a,n,t,p){return V(),R(B,L({type:e.type,disabled:e.props.disabled,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=s=>e.$emit("update:modelValue",s))},e.$attrs),H({"append-inner":i(()=>[o(E,{variant:"icon",disabled:e.props.disabled,color:e.ColorEnum.Dark,icon:e.icon,onClick:e.onToggle},null,8,["disabled","color","icon","onClick"]),T(e.$slots,"append-inner")]),_:2},[K(e.$slots,(s,m)=>({name:m,fn:i($=>[T(e.$slots,m,N(z($)))])}))]),1040,["type","disabled","modelValue"])}const d=S(W,[["render",X]]),Y=b({name:"PasswordFieldVariations",setup(){const e=l(null),r=l("Hello there"),a=l("General Kenobi");return{value1:e,value2:r,value3:a}}});function Z(e,r,a,n,t,p){return V(),R(G,null,{default:i(()=>[o(d,{label:e.$tr("ui.examples.password","Password"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.required-password-with-description","Required password, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","description","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.disabled-password-with-description","Disabled password, with description"),description:e.$tr("ui.examples.disabled-description","Disabled description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","description","modelValue"])]),_:1})}const _=S(Y,[["render",Z]]),ee=`<template>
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
`,re=b({name:"PasswordFieldRules",setup(){const e=l(!1),r=l(""),a=l(""),n=l("");return{TextRules:j,valid:e,value1:r,value2:a,value3:n}}});function se(e,r,a,n,t,p){return V(),R(J,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=s=>e.valid=s)},{default:i(()=>[o(G,null,{default:i(()=>[o(M,null,{default:i(()=>[o(Q,null,{default:i(()=>[A(" Form validity: "+I(e.valid??"false"),1)]),_:1})]),_:1}),o(u),o(d,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","rules","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","rules","modelValue"]),o(u),o(d,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const oe=S(re,[["render",se]]),ae=`<template>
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
}`,...(D=(C=f.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var x,y,k;v.parameters={...v.parameters,docs:{...(x=v.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(PasswordFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldRulesSource } } }
}`,...(k=(y=v.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};export{c as Default,v as Rules,f as Variations,_e as __namedExportsOrder,Ze as default};
