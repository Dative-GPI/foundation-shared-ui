import{ap as E,r as t,aw as T,aD as y,ax as g,az as n,b as l,aE as p,aF as b,B,s as w}from"./iframe-DE0PSNpF.js";import{F as r}from"./FSCheckbox-D7zG8xv_.js";import{C as D}from"./useColors-Fl1lmcuN.js";import{F as c}from"./FSCol-SFln5q6S.js";import{_ as f}from"./FSDivider-_22DEC3e.js";import{_ as h}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-D691SAmY.js";import"./useBreakpoints-C6_F8sBy.js";import"./css-Vx_gdQ6_.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSRow-4-fufKzE.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./density-D8tUBPLx.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./VInput-BsWhr38M.js";import"./index-MUeCrDeF.js";import"./transition-CCN_XYGc.js";const U=E({name:"CheckboxVariations",setup(){const e=t(!1),o=t(!1),i=t(!1),s=t(!0),x=t(!1),k=t(!1);return{ColorEnum:D,value1:e,value2:o,value3:i,value4:s,value5:x,value6:k}}});function N(e,o,i,s,x,k){return y(),g(c,{gap:"30px"},{default:n(()=>[l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["modelValue"]),l(r,{modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a),label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","label"]),l(r,{modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=a=>e.value3=a),label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","label","description"])]),_:1}),l(f),l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.error-color","Error color")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=a=>e.value4=a),color:e.ColorEnum.Error},null,8,["modelValue","color"]),l(r,{modelValue:e.value5,"onUpdate:modelValue":o[4]||(o[4]=a=>e.value5=a),color:e.ColorEnum.Error,label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","color","label"]),l(r,{modelValue:e.value6,"onUpdate:modelValue":o[5]||(o[5]=a=>e.value6=a),color:e.ColorEnum.Error,label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","color","label","description"])]),_:1}),l(f),l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.primary-color-disabled","Primary color, disabled")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:!1,disabled:!0}),l(r,{modelValue:!0,disabled:!0,label:e.$tr("ui.examples.second-checkbox-disabled","Second checkbox (disabled)")},null,8,["label"]),l(r,{modelValue:!1,disabled:!0,label:e.$tr("ui.examples.third-checkbox-disabled","Third checkbox (disabled)"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["label","description"])]),_:1})]),_:1})}const L=T(U,[["render",N]]),O=`<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.primary-color", "Primary color") }}
    </FSText>
    <FSCol>
      <FSCheckbox
        v-model="value1"
      />
      <FSCheckbox
        v-model="value2"
        :label="$tr('ui.examples.second-checkbox', 'Second checkbox')"
      />
      <FSCheckbox
        v-model="value3"
        :label="$tr('ui.examples.third-checkbox', 'Third checkbox')"
        :description="$tr('ui.examples.description-of-the-third-checkbox', 'Description of the third checkbox')"
      />
    </FSCol>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.error-color", "Error color") }}
    </FSText>
    <FSCol>
      <FSCheckbox
        v-model="value4"
        :color="ColorEnum.Error"
      />
      <FSCheckbox
        v-model="value5"
        :color="ColorEnum.Error"
        :label="$tr('ui.examples.second-checkbox', 'Second checkbox')"
      />
      <FSCheckbox
        v-model="value6"
        :color="ColorEnum.Error"
        :label="$tr('ui.examples.third-checkbox', 'Third checkbox')"
        :description="$tr('ui.examples.description-of-the-third-checkbox', 'Description of the third checkbox')"
      />
    </FSCol>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.primary-color-disabled", "Primary color, disabled") }}
    </FSText>
    <FSCol>
      <FSCheckbox
        :modelValue="false"
        :disabled="true"
      />
      <FSCheckbox
        :modelValue="true"
        :disabled="true"
        :label="$tr('ui.examples.second-checkbox-disabled', 'Second checkbox (disabled)')"
      />
      <FSCheckbox
        :modelValue="false"
        :disabled="true"
        :label="$tr('ui.examples.third-checkbox-disabled', 'Third checkbox (disabled)')"
        :description="$tr('ui.examples.description-of-the-third-checkbox', 'Description of the third checkbox')"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "CheckboxVariations",
  setup() {
    const value1 = ref(false);
    const value2 = ref(false);
    const value3 = ref(false);
    const value4 = ref(true);
    const value5 = ref(false);
    const value6 = ref(false);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4,
      value5,
      value6
    };
  }
});
<\/script>
`;w();const{expect:d,fn:q}=__STORYBOOK_MODULE_TEST__,de={title:"Shared/Components/Toggles/Checkbox",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Checkbox",modelValue:!1,"onUpdate:modelValue":q()},play:async({canvas:e,canvasElement:o,userEvent:i,args:s})=>{await i.click(e.getByText("Checkbox")),await d(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(!0),await d(o.querySelector(".mdi-checkbox-marked")).not.toBeNull(),await i.click(e.getByText("Checkbox")),await d(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(!1),await d(o.querySelector(".mdi-checkbox-blank-outline")).not.toBeNull()}},m={render:()=>B(L),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},ue=["Default","Variations"];var v,C,S;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Checkbox",
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(true);
    await expect(canvasElement.querySelector(".mdi-checkbox-marked")).not.toBeNull();
    await userEvent.click(canvas.getByText("Checkbox"));
    await expect(args["onUpdate:modelValue"]).toHaveBeenLastCalledWith(false);
    await expect(canvasElement.querySelector(".mdi-checkbox-blank-outline")).not.toBeNull();
  }
}`,...(S=(C=u.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var V,F,$;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => h(CheckboxVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CheckboxVariationsSource } } }
}`,...($=(F=m.parameters)==null?void 0:F.docs)==null?void 0:$.source}}};export{u as Default,m as Variations,ue as __namedExportsOrder,de as default};
