import{ap as S,r as t,c,aw as R,ax as V,ay as G,aL as M,az as i,m as N,aQ as J,aD as T,aI as P,aJ as Q,aK as Y,b as a,aE as j,aF as W,B,s as X}from"./iframe-DE0PSNpF.js";import{t as U,F as L,a as H}from"./FSTextField-CCN-qLav.js";import{_ as O}from"./FSButton-C8y4Fd45.js";import{u as Z,C as b}from"./useColors-Fl1lmcuN.js";import{p as _,r as ee,a as K,o as re}from"./props-CkbQL5BV.js";import{F as I}from"./FSCol-SFln5q6S.js";import{_ as p}from"./FSDivider-_22DEC3e.js";import{T as se}from"./rules-DTgju45E.js";import{_ as ae}from"./FSForm-B_CK4I8b.js";import{_ as oe}from"./FSRow-4-fufKzE.js";import{_ as le}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-C0jsUpQy.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./useRules-BZhNjTTp.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./attrs-MHE5gvkP.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSIcon-D691SAmY.js";import"./css-Vx_gdQ6_.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./time-6P37cY7x.js";import"./times-CqUFey1a.js";const te=K(H,["type","modelValue"]),ne=re(U,["update:modelValue"]),ie=S({name:"FSPasswordField",components:{FSTextField:L,FSButton:O},props:K(H,["type"]),emits:U,setup(e,{emit:r}){const{getColors:o}=Z(),l=o(b.Light),u=o(b.Dark),n=t(!0),s=c(()=>_(e,te)),m=ee(r,ne),F=c(()=>e.disabled?{"--fs-password-field-cursor":"default","--fs-password-field-color":l.dark,"--fs-password-field-hover-color":l.dark}:{"--fs-password-field-cursor":"pointer","--fs-password-field-color":u.base,"--fs-password-field-hover-color":u.dark}),z=c(()=>n.value?"password":"text"),A=c(()=>n.value?"mdi-eye-off-outline":"mdi-eye-outline");return{props:e,ColorEnum:b,type:z,textFieldProps:s,textFieldListeners:m,icon:A,style:F,onToggle:()=>{e.disabled||(n.value=!n.value)}}}});function de(e,r,o,l,u,n){return T(),V(L,N({type:e.type,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=s=>e.$emit("update:modelValue",s))},e.textFieldProps,J(e.textFieldListeners)),G({"append-inner":i(()=>[a(O,{variant:"icon",disabled:e.props.disabled,color:e.ColorEnum.Dark,icon:e.icon,onClick:e.onToggle},null,8,["disabled","color","icon","onClick"]),P(e.$slots,"append-inner")]),_:2},[M(e.$slots,(s,m)=>({name:m,fn:i(F=>[P(e.$slots,m,Q(Y(F)))])}))]),1040,["type","modelValue"])}const d=R(ie,[["render",de]]),ue=S({name:"PasswordFieldVariations",setup(){const e=t(null),r=t("Hello there"),o=t("General Kenobi");return{value1:e,value2:r,value3:o}}});function pe(e,r,o,l,u,n){return T(),V(I,null,{default:i(()=>[a(d,{label:e.$tr("ui.examples.password","Password"),modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.required-password-with-description","Required password, with description"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","description","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.disabled-password-with-description","Disabled password, with description"),description:e.$tr("ui.examples.disabled-description","Disabled description"),disabled:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","description","modelValue"])]),_:1})}const me=R(ue,[["render",pe]]),ce=`<template>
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
`,fe=S({name:"PasswordFieldRules",setup(){const e=t(!1),r=t(""),o=t(""),l=t("");return{TextRules:se,valid:e,value1:r,value2:o,value3:l}}});function ve(e,r,o,l,u,n){return T(),V(ae,{modelValue:e.valid,"onUpdate:modelValue":r[3]||(r[3]=s=>e.valid=s)},{default:i(()=>[a(I,null,{default:i(()=>[a(oe,null,{default:i(()=>[a(le,null,{default:i(()=>[j(" Form validity: "+W(e.valid??"false"),1)]),_:1})]),_:1}),a(p),a(d,{label:e.$tr("ui.examples.rules-required-min-10-characters","Rules: required & min 10 characters"),rules:[e.TextRules.required(),e.TextRules.min(10)],required:!0,modelValue:e.value1,"onUpdate:modelValue":r[0]||(r[0]=s=>e.value1=s)},null,8,["label","rules","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.rules-max-10-characters","Rules: max 10 characters"),rules:[e.TextRules.max(10)],required:!0,modelValue:e.value2,"onUpdate:modelValue":r[1]||(r[1]=s=>e.value2=s)},null,8,["label","rules","modelValue"]),a(p),a(d,{label:e.$tr("ui.examples.rules-required-min-10-characters-at","Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"),rules:[e.TextRules.required(),e.TextRules.min(10),e.TextRules.special(),e.TextRules.uppercase(),e.TextRules.lowercase(),e.TextRules.digit()],required:!0,modelValue:e.value3,"onUpdate:modelValue":r[2]||(r[2]=s=>e.value3=s)},null,8,["label","rules","modelValue"])]),_:1})]),_:1},8,["modelValue"])}const we=R(fe,[["render",ve]]),Fe=`<template>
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
`;X();const{expect:$,fn:be}=__STORYBOOK_MODULE_TEST__,mr={title:"Shared/Components/Input fields/PasswordField",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},f={args:{label:"Password",onClick:be()},play:async({canvas:e,canvasElement:r,userEvent:o,args:l})=>{await $(await e.findByText("Password")).toBeVisible(),await o.click(r.querySelector("input[type=password]")),await $(l.onClick).toHaveBeenCalledTimes(1)}},v={render:()=>B(me),parameters:{controls:{disable:!0},docs:{source:{code:ce}}}},w={render:()=>B(we),parameters:{controls:{disable:!0},docs:{source:{code:Fe}}}},cr=["Default","Variations","Rules"];var x,g,q;f.parameters={...f.parameters,docs:{...(x=f.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(q=(g=f.parameters)==null?void 0:g.docs)==null?void 0:q.source}}};var y,C,h;v.parameters={...v.parameters,docs:{...(y=v.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(PasswordFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldVariationsSource } } }
}`,...(h=(C=v.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};var D,k,E;w.parameters={...w.parameters,docs:{...(D=w.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => h(PasswordFieldRules),
  parameters: { controls: { disable: true }, docs: { source: { code: PasswordFieldRulesSource } } }
}`,...(E=(k=w.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};export{f as Default,w as Rules,v as Variations,cr as __namedExportsOrder,mr as default};
