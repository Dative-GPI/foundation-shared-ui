import{ag as E,r as t,ah as T,ao as y,ai as g,ak as n,b as l,ap as p,aq as b,B,s as w}from"./iframe-Bao-OUmR.js";import{F as r}from"./FSCheckbox-YC3wt3U4.js";import{C as D}from"./useColors-Cp5QIfjM.js";import{F as c}from"./FSCol-SbtrZ6o0.js";import{_ as f}from"./FSDivider-D4W_Xgef.js";import{_ as h}from"./FSText-CukNoJWl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DqizC1PF.js";import"./useBreakpoints-DDDHtjoh.js";import"./css-DKar_vS8.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./FSSpan-CTB0u2bP.js";import"./useSlots-CUugBx_z.js";import"./FSRow-CuOoJEzT.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./density-CN0LT2zM.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";const U=E({name:"CheckboxVariations",setup(){const e=t(!1),o=t(!1),i=t(!1),s=t(!0),x=t(!1),k=t(!1);return{ColorEnum:D,value1:e,value2:o,value3:i,value4:s,value5:x,value6:k}}});function N(e,o,i,s,x,k){return y(),g(c,{gap:"30px"},{default:n(()=>[l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=a=>e.value1=a)},null,8,["modelValue"]),l(r,{modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=a=>e.value2=a),label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","label"]),l(r,{modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=a=>e.value3=a),label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","label","description"])]),_:1}),l(f),l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.error-color","Error color")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:e.value4,"onUpdate:modelValue":o[3]||(o[3]=a=>e.value4=a),color:e.ColorEnum.Error},null,8,["modelValue","color"]),l(r,{modelValue:e.value5,"onUpdate:modelValue":o[4]||(o[4]=a=>e.value5=a),color:e.ColorEnum.Error,label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","color","label"]),l(r,{modelValue:e.value6,"onUpdate:modelValue":o[5]||(o[5]=a=>e.value6=a),color:e.ColorEnum.Error,label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","color","label","description"])]),_:1}),l(f),l(h,null,{default:n(()=>[p(b(e.$tr("ui.examples.primary-color-disabled","Primary color, disabled")),1)]),_:1}),l(c,null,{default:n(()=>[l(r,{modelValue:!1,disabled:!0}),l(r,{modelValue:!0,disabled:!0,label:e.$tr("ui.examples.second-checkbox-disabled","Second checkbox (disabled)")},null,8,["label"]),l(r,{modelValue:!1,disabled:!0,label:e.$tr("ui.examples.third-checkbox-disabled","Third checkbox (disabled)"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["label","description"])]),_:1})]),_:1})}const q=T(U,[["render",N]]),L=`<template>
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
`;w();const{expect:d,fn:O}=__STORYBOOK_MODULE_TEST__,ce={title:"Shared/Components/Toggles/Checkbox",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},u={args:{label:"Checkbox",modelValue:!1,"onUpdate:modelValue":O()},play:async({canvas:e,canvasElement:o,userEvent:i,args:s})=>{await i.click(e.getByText("Checkbox")),await d(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(!0),await d(o.querySelector(".mdi-checkbox-marked")).not.toBeNull(),await i.click(e.getByText("Checkbox")),await d(s["onUpdate:modelValue"]).toHaveBeenLastCalledWith(!1),await d(o.querySelector(".mdi-checkbox-blank-outline")).not.toBeNull()}},m={render:()=>B(q),parameters:{controls:{disable:!0},docs:{source:{code:L}}}},de=["Default","Variations"];var v,C,S;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...($=(F=m.parameters)==null?void 0:F.docs)==null?void 0:$.source}}};export{u as Default,m as Variations,de as __namedExportsOrder,ce as default};
