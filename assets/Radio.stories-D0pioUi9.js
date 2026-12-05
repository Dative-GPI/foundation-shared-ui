import{aa as b,r as s,af as C,am as T,ag as R,ai as r,b as n,an as u,ao as p,A as y}from"./iframe-KZFTAGMf.js";import{F as i}from"./FSRadioGroup-Ce_iv4E9.js";import{C as $}from"./useColors-C8eBSsqS.js";import{F as x}from"./FSCol-CzZjqlUv.js";import{_ as c}from"./FSDivider-Dh5slcN7.js";import{_ as m}from"./FSText-Ca9jLGbY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRadio-BKNXvH9G.js";import"./FSIcon-BLA9u7Nx.js";import"./useBreakpoints-7nK3XIqQ.js";import"./css-CVvFac3y.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./FSSpan-CIM7kD4T.js";import"./useSlots-qGqrcwWi.js";import"./FSRow-DVcnl2k7.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./VSelectionControl-DYsalvHI.js";import"./density-DV2rsm8C.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";const D=[{value:0,item:null},{value:1,label:"Second option",item:null},{value:2,label:"Third option",description:"Description of the third option",item:null}],h=b({name:"RadioVariations",setup(){const o=s(null),e=s(0),d=s(1);return{ColorEnum:$,options:D,value1:o,value2:e,value3:d}}});function E(o,e,d,P,W,w){return T(),R(x,{gap:"30px"},{default:r(()=>[n(m,null,{default:r(()=>[u(p(o.$tr("ui.examples.primary-color","Primary color")),1)]),_:1}),n(i,{values:o.options,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=a=>o.value1=a)},null,8,["values","modelValue"]),n(c),n(m,null,{default:r(()=>[u(p(o.$tr("ui.examples.warning-color","Warning color")),1)]),_:1}),n(i,{values:o.options,modelValue:o.value2,"onUpdate:modelValue":e[1]||(e[1]=a=>o.value2=a),color:o.ColorEnum.Warning},null,8,["values","modelValue","color"]),n(c),n(m,null,{default:r(()=>[u(p(o.$tr("ui.examples.primary-color-disabled","Primary color, disabled")),1)]),_:1}),n(i,{values:o.options,modelValue:o.value3,"onUpdate:modelValue":e[2]||(e[2]=a=>o.value3=a),disabled:!0},null,8,["values","modelValue"])]),_:1})}const k=C(h,[["render",E]]),G=`<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.primary-color", "Primary color") }}
    </FSText>
    <FSRadioGroup
      :values="options"
      v-model="value1"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.warning-color", "Warning color") }}
    </FSText>
    <FSRadioGroup
      :values="options"
      v-model="value2"
      :color="ColorEnum.Warning"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.primary-color-disabled", "Primary color, disabled") }}
    </FSText>
    <FSRadioGroup
      :values="options"
      v-model="value3"
      :disabled="true"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const options = [
  { value: 0, item: null },
  { value: 1, label: "Second option", item: null },
  { value: 2, label: "Third option", description: "Description of the third option", item: null }
];

export default defineComponent({
  name: "RadioVariations",
  setup() {
    const value1 = ref<number | null>(null);
    const value2 = ref(0);
    const value3 = ref(1);

    return {
      ColorEnum,
      options,
      value1,
      value2,
      value3
    };
  }
});
<\/script>
`,ro={title:"Shared/Components/Toggles/Radio",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},l={args:{values:[{value:0,label:"First option",item:null},{value:1,label:"Second option",item:null}],modelValue:0}},t={render:()=>y(k),parameters:{controls:{disable:!0},docs:{source:{code:G}}}},lo=["Default","Variations"];var v,f,S;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    values: [
      { value: 0, label: "First option", item: null },
      { value: 1, label: "Second option", item: null }
    ],
    modelValue: 0
  }
}`,...(S=(f=l.parameters)==null?void 0:f.docs)==null?void 0:S.source}}};var F,V,g;t.parameters={...t.parameters,docs:{...(F=t.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(RadioVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: RadioVariationsSource } } }
}`,...(g=(V=t.parameters)==null?void 0:V.docs)==null?void 0:g.source}}};export{l as Default,t as Variations,lo as __namedExportsOrder,ro as default};
