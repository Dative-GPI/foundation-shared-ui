import{aa as $,r as t,af as E,am as T,ag as g,ai as n,b as o,an as c,ao as u,A as D}from"./iframe-D66aMssq.js";import{F as a}from"./FSCheckbox-BsdjMYht.js";import{C as y}from"./useColors-CBh8UXXb.js";import{F as i}from"./FSCol-ZQsvlvlu.js";import{_ as f}from"./FSDivider-DiXOndBM.js";import{_ as m}from"./FSText-DuJMK2v2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-BOKikhNu.js";import"./useBreakpoints-DA4C5BU1.js";import"./css-CSYD2b8o.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./FSSpan-5ne5ewzW.js";import"./useSlots-DYTPHP8z.js";import"./FSRow-lMkV5MGu.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./VSelectionControl-Bzy7EdIS.js";import"./density-Dpw5K7Y6.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./VInput-D9j8lXs_.js";import"./index-BWRjBuYh.js";import"./transition-lGG7H3s-.js";const U=$({name:"CheckboxVariations",setup(){const e=t(!1),l=t(!1),p=t(!1),b=t(!0),h=t(!1),x=t(!1);return{ColorEnum:y,value1:e,value2:l,value3:p,value4:b,value5:h,value6:x}}});function P(e,l,p,b,h,x){return T(),g(i,{gap:"30px"},{default:n(()=>[o(m,null,{default:n(()=>[c(u(e.$tr("ui.examples.primary-color","Primary color")),1)]),_:1}),o(i,null,{default:n(()=>[o(a,{modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=r=>e.value1=r)},null,8,["modelValue"]),o(a,{modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=r=>e.value2=r),label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","label"]),o(a,{modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=r=>e.value3=r),label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","label","description"])]),_:1}),o(f),o(m,null,{default:n(()=>[c(u(e.$tr("ui.examples.error-color","Error color")),1)]),_:1}),o(i,null,{default:n(()=>[o(a,{modelValue:e.value4,"onUpdate:modelValue":l[3]||(l[3]=r=>e.value4=r),color:e.ColorEnum.Error},null,8,["modelValue","color"]),o(a,{modelValue:e.value5,"onUpdate:modelValue":l[4]||(l[4]=r=>e.value5=r),color:e.ColorEnum.Error,label:e.$tr("ui.examples.second-checkbox","Second checkbox")},null,8,["modelValue","color","label"]),o(a,{modelValue:e.value6,"onUpdate:modelValue":l[5]||(l[5]=r=>e.value6=r),color:e.ColorEnum.Error,label:e.$tr("ui.examples.third-checkbox","Third checkbox"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["modelValue","color","label","description"])]),_:1}),o(f),o(m,null,{default:n(()=>[c(u(e.$tr("ui.examples.primary-color-disabled","Primary color, disabled")),1)]),_:1}),o(i,null,{default:n(()=>[o(a,{modelValue:!1,disabled:!0}),o(a,{modelValue:!0,disabled:!0,label:e.$tr("ui.examples.second-checkbox-disabled","Second checkbox (disabled)")},null,8,["label"]),o(a,{modelValue:!1,disabled:!0,label:e.$tr("ui.examples.third-checkbox-disabled","Third checkbox (disabled)"),description:e.$tr("ui.examples.description-of-the-third-checkbox","Description of the third checkbox")},null,8,["label","description"])]),_:1})]),_:1})}const B=E(U,[["render",P]]),N=`<template>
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
`,te={title:"Shared/Components/Toggles/Checkbox",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},s={args:{label:"Checkbox",modelValue:!1}},d={render:()=>D(B),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},ie=["Default","Variations"];var k,v,C;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    label: "Checkbox",
    modelValue: false
  }
}`,...(C=(v=s.parameters)==null?void 0:v.docs)==null?void 0:C.source}}};var S,V,F;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(CheckboxVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: CheckboxVariationsSource } } }
}`,...(F=(V=d.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};export{s as Default,d as Variations,ie as __namedExportsOrder,te as default};
