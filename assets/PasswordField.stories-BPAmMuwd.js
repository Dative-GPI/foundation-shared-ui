import{ah as S,r as t,c,am as R,an as V,ao as I,aB as M,ap as i,m as N,aG as Y,at as T,ay as P,az as j,aA as J,b as a,au as Q,av as W,B,s as X}from"./iframe-CBSP965r.js";import{t as U,F as H,a as L}from"./FSTextField-bvyGMNxG.js";import{_ as O}from"./FSButton-CYG9BlzJ.js";import{u as Z,C as b}from"./useColors-B9Ga33B2.js";import{p as _,r as ee,a as A,o as re}from"./props-CkbQL5BV.js";import{F as G}from"./FSCol-C6hAAl5_.js";import{_ as p}from"./FSDivider-PeXeu37P.js";import{T as se}from"./rules-COZPApQQ.js";import{_ as ae}from"./FSForm-BOfTTpAW.js";import{_ as oe}from"./FSRow-BKKDkAVt.js";import{_ as le}from"./FSText-al-eTlJz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./useRules-DHEvbS3S.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSIcon-BX4CHYfq.js";import"./css-CZjRhrIJ.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./time-BeW6KA-g.js";import"./times-CqUFey1a.js";import"./useDateFormat-BlSuDAB4.js";import"./startOfDay-C4pDH4rb.js";const te=A(L,["type","modelValue"]),ne=re(U,["update:modelValue"]),ie=S({name:"FSPasswordField",components:{FSTextField:H,FSButton:O},props:A(L,["type"]),emits:U,setup(e,{emit:r}){const{getColors:o}=Z(),l=o(b.Light),u=o(b.Dark),n=t(!0),s=c(()=>_(e,te)),m=ee(r,ne),F=c(()=>e.disabled?{"--fs-password-field-cursor":"default","--fs-password-field-color":l.dark,"--fs-password-field-hover-color":l.dark}:{"--fs-password-field-cursor":"pointer","--fs-password-field-color":u.base,"--fs-password-field-hover-color":u.dark}),K=c(()=>n.value?"password":"text"),z=c(()=>n.value?"mdi-eye-off-outline":"mdi-eye-outline");return{props:e,ColorEnum:b,type:K,textFieldProps:s,textFieldListeners:m,icon:z,style:F,onToggle:()=>{e.disabled||(n.value=!n.value)}}}});function de(e,r,o,l,u,n){return T(),V(H,N({type:e.type,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=s=>e.$emit("update:modelValue",s))},e.textFieldProps,Y(e.textFieldListeners)),I({"append-inner":i(()=>[a(O,{variant:"icon",disabled:e.props.disabled,color:e.ColorEnum.Dark,icon:e.icon,onClick:e.onToggle},null,8,["disabled","color","icon","onClick"]),P(e.$slots,"append-inner")]),_:2},[M(e.$slots,(s,m)=>({name:m,fn:i(F=>[P(e.$slots,m,j(J(F)))])}))]),1040,["type","modelValue"])}const d=R(ie,[["render",de]]),ue=S({name:"PasswordFieldVariations",setup(){const e=t(null),r=t("Hello there"),o=t("General Kenobi");return{value1:e,value2:r,value3:o}}});function pe(e,r,o,l,u,n){return T(),V(G,null,{default:i(()=>[a(d,{label:e.$tr("ui.examples.password","Password"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.required-password-with-description","Required password, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","description","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.disabled-password-with-description","Disabled password, with description"),description:e.$tr("ui.examples.disabled-description","Disabled description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","description","modelValue"])]),_:1})}const me=R(ue,[["render",pe]]),ce=`<template>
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
`,fe=S({name:"PasswordFieldRules",setup(){const e=t(!1),r=t(""),o=t(""),l=t("");return{TextRules:se,valid:e,value1:r,value2:o,value3:l}}});function ve(e,r,o,l,u,n){return T(),V(ae,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=s=>e.valid=s)},{default:i(()=>[a(G,null,{default:i(()=>[a(oe,null,{default:i(()=>[a(le,null,{default:i(()=>[Q(" Form validity: "+W(e.valid??"false"),1)]),_:1})]),_:1}),a(p),a(d,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","rules","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","rules","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const we=R(fe,[["render",ve]]),Fe=`<template>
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
`;X();const{expect:$,fn:be}=__STORYBOOK_MODULE_TEST__,vr={title:"Shared/Components/Input fields/PasswordField",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},f={args:{label:"Password",onClick:be()},play:async({canvas:e,canvasElement:r,userEvent:o,args:l})=>{await $(await e.findByText("Password")).toBeVisible(),await o.click(r.querySelector("input[type=password]")),await $(l.onClick).toHaveBeenCalledTimes(1)}},v={render:()=>B(me),parameters:{controls:{disable:!0},docs:{source:{code:ce}}}},w={render:()=>B(we),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},wr=["Default","Variations","Rules"];var g,x,q;f.parameters={...f.parameters,docs:{...(g=f.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Password",
    onClick: fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await expect(await canvas.findByText("Password")).toBeVisible();
    // Un champ mot de passe n'a pas de rôle ARIA (ni \`textbox\`, ni autre) : on le trouve par son type.
    await userEvent.click(canvasElement.querySelector<HTMLElement>("input[type=password]")!);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  }
}`,...(q=(x=f.parameters)==null?void 0:x.docs)==null?void 0:q.source}}};var y,C,h;v.parameters={...v.parameters,docs:{...(y=v.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(PasswordFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldVariationsSource } } }
}`,...(h=(C=v.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};var D,k,E;w.parameters={...w.parameters,docs:{...(D=w.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => h(PasswordFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldRulesSource } } }
}`,...(E=(k=w.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};export{f as Default,w as Rules,v as Variations,wr as __namedExportsOrder,vr as default};
