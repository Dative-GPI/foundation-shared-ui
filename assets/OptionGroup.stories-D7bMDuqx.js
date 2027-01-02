import{ai as D,r as t,an as x,au as g,ao as y,aq as i,b as n,av as a,aw as s,as as E,F as G,aC as q,B as P}from"./iframe-BZsqeLBb.js";import{F as r,_ as w}from"./FSOptionGroup-B3M0pM5O.js";import{C as f}from"./useColors-DeJ_VLVt.js";import{F as A}from"./FSCol-8MuK0pJp.js";import{_ as p}from"./FSDivider-B2NNN02R.js";import{_ as u}from"./FSText-DdvOEDfn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CncrDUIk.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./color-BCnpn5Lp.js";import"./intersectionObserver-jHE1q2RO.js";import"./size-CEsXzqhL.js";import"./FSSpan-DTzyEGSz.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSWrapGroup-N-tzfFVs.js";const I=[...Array(10).keys()].map(e=>({id:e.toString(),icon:`mdi-numeric-${e+1}`})),U=[...Array(6).keys()].map(e=>({id:e.toString(),icon:`mdi-dice-${e+1}-outline`})),B=[...Array(6).keys()].map(e=>({id:e.toString(),icon:`mdi-hexagon-slice-${e+1}`})),M=[{id:"0",icon:"mdi-wifi-strength-off-outline"},{id:"1",icon:"mdi-wifi-strength-outline"},{id:"2",icon:"mdi-wifi-strength-1"},{id:"3",icon:"mdi-wifi-strength-2"},{id:"4",icon:"mdi-wifi-strength-3"},{id:"5",icon:"mdi-wifi-strength-4"}],N=[{id:0,label:"All notifications"},{id:1,icon:"mdi-alert-circle-outline"},{id:2,icon:"mdi-alert-outline"},{id:3,icon:"mdi-information-outline"}],W=[{id:"day",label:"Day"},{id:"week",label:"Week"},{id:"month",label:"Month"}],L=D({name:"OptionGroupVariations",setup(){const e=t(null),o=t(null),S=t(["0"]),d=t("0"),C=t(null),F=t("week");return{ColorEnum:f,signals:M,value1:e,value2:o,value3:S,value4:d,value5:C,value6:F,values1:I,values2:U,values3:B,values5:N,values6:W,signalColor:m=>d.value===m?f.Success:f.Error,toggleSignal:m=>{d.value=d.value===m?null:m}}}});function j(e,o,S,d,C,F){return g(),y(A,{gap:"30px"},{default:i(()=>[n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.props-only-wrap-single-selection-not","Props only, wrap, single selection, not required")),1)]),_:1}),n(r,{optionPadding:"4px 16px",required:!1,values:e.values1,modelValue:e.value1,"onUpdate:modelValue":o[0]||(o[0]=l=>e.value1=l)},null,8,["values","modelValue"]),n(p),n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.props-only-slide-single-selection-required","Props only, slide, single selection, required")),1)]),_:1}),n(r,{variant:"slide",activeColor:e.ColorEnum.Success,values:e.values2,modelValue:e.value2,"onUpdate:modelValue":o[1]||(o[1]=l=>e.value2=l)},null,8,["activeColor","values","modelValue"]),n(p),n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.props-item-template-slide-multiple-selection","Props & item template, slide, multiple selection, required")),1)]),_:1}),n(r,{variant:"slide",activeColor:e.ColorEnum.Dark,multiple:!0,values:e.values3,modelValue:e.value3,"onUpdate:modelValue":o[2]||(o[2]=l=>e.value3=l)},{item:i(()=>[n(w,{appendIcon:"mdi-ski-water"})]),_:1},8,["activeColor","values","modelValue"]),n(p),n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.default-template-slide-single-selection-not","Default template, slide, single selection, not required")),1)]),_:1}),n(r,{padding:"8px",gap:"8px",modelValue:e.value4},{default:i(()=>[(g(!0),E(G,null,q(e.signals,l=>(g(),y(w,{key:l.id,icon:l.icon,color:e.signalColor(l.id),onClick:T=>e.toggleSignal(l.id)},null,8,["icon","color","onClick"]))),128))]),_:1},8,["modelValue"]),n(p),n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.props-only-full-width","Props only, full width")),1)]),_:1}),n(r,{variant:"fullwidth",required:!1,values:e.values5,modelValue:e.value5,"onUpdate:modelValue":o[3]||(o[3]=l=>e.value5=l)},null,8,["values","modelValue"]),n(p),n(u,null,{default:i(()=>[a(s(e.$tr("ui.examples.props-only-border-color","Props only, border color")),1)]),_:1}),n(r,{borderColor:e.ColorEnum.Dark,values:e.values6,modelValue:e.value6,"onUpdate:modelValue":o[4]||(o[4]=l=>e.value6=l)},null,8,["borderColor","values","modelValue"])]),_:1})}const z=x(L,[["render",j]]),H=`<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.props-only-wrap-single-selection-not", "Props only, wrap, single selection, not required") }}
    </FSText>
    <FSOptionGroup
      optionPadding="4px 16px"
      :required="false"
      :values="values1"
      v-model="value1"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-slide-single-selection-required", "Props only, slide, single selection, required") }}
    </FSText>
    <FSOptionGroup
      variant="slide"
      :activeColor="ColorEnum.Success"
      :values="values2"
      v-model="value2"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-item-template-slide-multiple-selection", "Props & item template, slide, multiple selection, required") }}
    </FSText>
    <FSOptionGroup
      variant="slide"
      :activeColor="ColorEnum.Dark"
      :multiple="true"
      :values="values3"
      v-model="value3"
    >
      <template
        #item
      >
        <FSOptionItem
          appendIcon="mdi-ski-water"
        />
      </template>
    </FSOptionGroup>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.default-template-slide-single-selection-not", "Default template, slide, single selection, not required") }}
    </FSText>
    <FSOptionGroup
      padding="8px"
      gap="8px"
      :modelValue="value4"
    >
      <FSOptionItem
        v-for="signal in signals"
        :key="signal.id"
        :icon="signal.icon"
        :color="signalColor(signal.id)"
        @click="toggleSignal(signal.id)"
      />
    </FSOptionGroup>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-full-width", "Props only, full width") }}
    </FSText>
    <FSOptionGroup
      variant="fullwidth"
      :required="false"
      :values="values5"
      v-model="value5"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-border-color", "Props only, border color") }}
    </FSText>
    <FSOptionGroup
      :borderColor="ColorEnum.Dark"
      :values="values6"
      v-model="value6"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const values1 = [...Array(10).keys()].map((i) => ({
  id: i.toString(),
  icon: \`mdi-numeric-\${i + 1}\`
}));
const values2 = [...Array(6).keys()].map((i) => ({
  id: i.toString(),
  icon: \`mdi-dice-\${i + 1}-outline\`
}));
const values3 = [...Array(6).keys()].map((i) => ({
  id: i.toString(),
  icon: \`mdi-hexagon-slice-\${i + 1}\`
}));
const signals = [
  { id: "0", icon: "mdi-wifi-strength-off-outline" },
  { id: "1", icon: "mdi-wifi-strength-outline" },
  { id: "2", icon: "mdi-wifi-strength-1" },
  { id: "3", icon: "mdi-wifi-strength-2" },
  { id: "4", icon: "mdi-wifi-strength-3" },
  { id: "5", icon: "mdi-wifi-strength-4" }
];
const values5 = [
  { id: 0, label: "All notifications" },
  { id: 1, icon: "mdi-alert-circle-outline" },
  { id: 2, icon: "mdi-alert-outline" },
  { id: 3, icon: "mdi-information-outline" }
];
const values6 = [
  { id: "day", label: "Day" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" }
];

export default defineComponent({
  name: "OptionGroupVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>(["0"]);
    const value4 = ref<string | null>("0");
    const value5 = ref<number | null>(null);
    const value6 = ref<string | null>("week");

    const signalColor = (id: string): ColorEnum => {
      return value4.value === id ? ColorEnum.Success : ColorEnum.Error;
    };

    const toggleSignal = (id: string): void => {
      value4.value = value4.value === id ? null : id;
    };

    return {
      ColorEnum,
      signals,
      value1,
      value2,
      value3,
      value4,
      value5,
      value6,
      values1,
      values2,
      values3,
      values5,
      values6,
      signalColor,
      toggleSignal
    };
  }
});
<\/script>
`,Ve={title:"Shared/Components/OptionGroup",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={args:{values:[{id:"1",label:"One"},{id:"2",label:"Two"},{id:"3",label:"Three"}],modelValue:"1"}},v={render:()=>P(z),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},ke=["Default","Variations"];var V,k,b;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    values: [
      { id: "1", label: "One" },
      { id: "2", label: "Two" },
      { id: "3", label: "Three" }
    ],
    modelValue: "1"
  }
}`,...(b=(k=c.parameters)==null?void 0:k.docs)==null?void 0:b.source}}};var $,h,O;v.parameters={...v.parameters,docs:{...($=v.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => h(OptionGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: OptionGroupVariationsSource } } }
}`,...(O=(h=v.parameters)==null?void 0:h.docs)==null?void 0:O.source}}};export{c as Default,v as Variations,ke as __namedExportsOrder,Ve as default};
