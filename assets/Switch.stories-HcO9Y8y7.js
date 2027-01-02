import{ap as g,r as n,aw as x,aD as T,ax as D,az as r,b as l,aE as s,aF as d,B as E}from"./iframe-DE0PSNpF.js";import i from"./FSSwitch-xlG0D0jb.js";import{C as y}from"./useColors-Fl1lmcuN.js";import{F as a}from"./FSCol-SFln5q6S.js";import{_ as w}from"./FSDivider-_22DEC3e.js";import{_ as u}from"./FSText-BHJjQfdE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useRules-BZhNjTTp.js";import"./attrs-MHE5gvkP.js";import"./index-MUeCrDeF.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./VInput-BsWhr38M.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./intersectionObserver-DXovxQU9.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./VProgressCircular-CfHOzanm.js";const U=g({name:"SwitchVariations",setup(){const e=n(!1),t=n(!1),c=n(!1),h=n(!0),S=n(!1),f=n(!1);return{ColorEnum:y,value1:e,value2:t,value3:c,value4:h,value5:S,value6:f}}});function k(e,t,c,h,S,f){return T(),D(a,{gap:"30px"},{default:r(()=>[l(u,{font:"text-h3"},{default:r(()=>[s(d(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1}),l(a,null,{default:r(()=>[l(i,{modelValue:e.value1,"onUpdate:modelValue":t[0]||(t[0]=o=>e.value1=o)},null,8,["modelValue"]),l(i,{modelValue:e.value2,"onUpdate:modelValue":t[1]||(t[1]=o=>e.value2=o),label:e.$tr("ui.examples.second-switch","Second switch")},null,8,["modelValue","label"]),l(i,{modelValue:e.value3,"onUpdate:modelValue":t[2]||(t[2]=o=>e.value3=o),label:e.$tr("ui.examples.third-switch","Third switch"),description:e.$tr("ui.examples.description-of-the-third-switch","Description of the third switch")},null,8,["modelValue","label","description"])]),_:1}),l(u,{font:"text-h3"},{default:r(()=>[s(d(e.$tr("ui.examples.variant-right","Variant right")),1)]),_:1}),l(a,null,{default:r(()=>[l(i,{variant:"right",modelValue:e.value1,"onUpdate:modelValue":t[3]||(t[3]=o=>e.value1=o)},null,8,["modelValue"]),l(i,{variant:"right",modelValue:e.value2,"onUpdate:modelValue":t[4]||(t[4]=o=>e.value2=o),label:e.$tr("ui.examples.second-switch","Second switch")},null,8,["modelValue","label"]),l(i,{variant:"right",modelValue:e.value3,"onUpdate:modelValue":t[5]||(t[5]=o=>e.value3=o),label:e.$tr("ui.examples.third-switch","Third switch"),description:e.$tr("ui.examples.description-of-the-third-switch","Description of the third switch")},null,8,["modelValue","label","description"])]),_:1}),l(w),l(u,{font:"text-h3"},{default:r(()=>[s(d(e.$tr("ui.examples.success-color","Success color")),1)]),_:1}),l(a,null,{default:r(()=>[l(i,{modelValue:e.value4,"onUpdate:modelValue":t[6]||(t[6]=o=>e.value4=o),color:e.ColorEnum.Success},null,8,["modelValue","color"]),l(i,{modelValue:e.value5,"onUpdate:modelValue":t[7]||(t[7]=o=>e.value5=o),color:e.ColorEnum.Success,label:e.$tr("ui.examples.second-switch","Second switch")},null,8,["modelValue","color","label"]),l(i,{modelValue:e.value6,"onUpdate:modelValue":t[8]||(t[8]=o=>e.value6=o),color:e.ColorEnum.Success,label:e.$tr("ui.examples.third-switch","Third switch"),description:e.$tr("ui.examples.description-of-the-third-switch","Description of the third switch")},null,8,["modelValue","color","label","description"])]),_:1}),l(w),l(u,{font:"text-h3"},{default:r(()=>[s(d(e.$tr("ui.examples.primary-color-disabled","Primary color, disabled")),1)]),_:1}),l(a,null,{default:r(()=>[l(i,{modelValue:!1,disabled:!0}),l(i,{modelValue:!0,disabled:!0,label:e.$tr("ui.examples.second-switch-disabled","Second switch (disabled)")},null,8,["label"]),l(i,{modelValue:!1,disabled:!0,label:e.$tr("ui.examples.third-switch-disabled","Third switch (disabled)"),description:e.$tr("ui.examples.description-of-the-third-switch","Description of the third switch")},null,8,["label","description"])]),_:1})]),_:1})}const P=x(U,[["render",k]]),B=`<template>
  <FSCol
    gap="30px"
  >
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.primary-color", "Primary color") }}
    </FSText>
    <FSCol>
      <FSSwitch
        v-model="value1"
      />
      <FSSwitch
        v-model="value2"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        v-model="value3"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.variant-right", "Variant right") }}
    </FSText>
    <FSCol>
      <FSSwitch
        variant="right"
        v-model="value1"
      />
      <FSSwitch
        variant="right"
        v-model="value2"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        variant="right"
        v-model="value3"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.success-color", "Success color") }}
    </FSText>
    <FSCol>
      <FSSwitch
        v-model="value4"
        :color="ColorEnum.Success"
      />
      <FSSwitch
        v-model="value5"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.second-switch', 'Second switch')"
      />
      <FSSwitch
        v-model="value6"
        :color="ColorEnum.Success"
        :label="$tr('ui.examples.third-switch', 'Third switch')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.primary-color-disabled", "Primary color, disabled") }}
    </FSText>
    <FSCol>
      <FSSwitch
        :modelValue="false"
        :disabled="true"
      />
      <FSSwitch
        :modelValue="true"
        :disabled="true"
        :label="$tr('ui.examples.second-switch-disabled', 'Second switch (disabled)')"
      />
      <FSSwitch
        :modelValue="false"
        :disabled="true"
        :label="$tr('ui.examples.third-switch-disabled', 'Third switch (disabled)')"
        :description="$tr('ui.examples.description-of-the-third-switch', 'Description of the third switch')"
      />
    </FSCol>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SwitchVariations",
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
`,ce={title:"Shared/Components/Toggles/Switch",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{label:"Switch",modelValue:!1}},p={render:()=>E(P),parameters:{controls:{disable:!0},docs:{source:{code:B}}}},he=["Default","Variations"];var v,b,V;m.parameters={...m.parameters,docs:{...(v=m.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    label: "Switch",
    modelValue: false
  }
}`,...(V=(b=m.parameters)==null?void 0:b.docs)==null?void 0:V.source}}};var F,$,C;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(SwitchVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SwitchVariationsSource } } }
}`,...(C=($=p.parameters)==null?void 0:$.docs)==null?void 0:C.source}}};export{m as Default,p as Variations,he as __namedExportsOrder,ce as default};
