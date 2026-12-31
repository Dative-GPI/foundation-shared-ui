import{ah as T,r as s,am as G,at as g,an as F,ap as o,b as n,au as u,av as d,ar as q,F as E,aB as b,B as D}from"./iframe-Bg2LHfbk.js";import{F as t,_ as y}from"./FSOptionGroup-BwvvpCEo.js";import{C as f}from"./useColors-D9zcCcLj.js";import{F as P}from"./FSCol-B-fQlsqm.js";import{_ as m}from"./FSDivider-CepBM9S_.js";import{_ as p}from"./FSText-BrIEZV9y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSRouterLink-K3jD-Apa.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BVFpSSpR.js";import"./index-BL6Fe43C.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSWrapGroup-Dwja3nYn.js";const A=[...Array(10).keys()].map(e=>({id:e.toString(),icon:`mdi-numeric-${e+1}`})),B=[...Array(6).keys()].map(e=>({id:e.toString(),icon:`mdi-dice-${e+1}-outline`})),I=[...Array(6).keys()].map(e=>({id:e.toString(),icon:`mdi-hexagon-slice-${e+1}`})),U=[{id:"0",icon:"mdi-wifi-strength-off-outline"},{id:"1",icon:"mdi-wifi-strength-outline"},{id:"2",icon:"mdi-wifi-strength-1"},{id:"3",icon:"mdi-wifi-strength-2"},{id:"4",icon:"mdi-wifi-strength-3"},{id:"5",icon:"mdi-wifi-strength-4"}],N=[{id:0,label:"All notifications"},{id:1,icon:"mdi-alert-circle-outline"},{id:2,icon:"mdi-alert-outline"},{id:3,icon:"mdi-information-outline"}],L=T({name:"OptionGroupVariations",setup(){const e=s(null),l=s(null),S=s(["0"]),r=s("0"),C=s(null);return{ColorEnum:f,signals:U,value1:e,value2:l,value3:S,value4:r,value5:C,values1:A,values2:B,values3:I,values5:N,signalColor:a=>r.value===a?f.Success:f.Error,toggleSignal:a=>{r.value=r.value===a?null:a}}}});function j(e,l,S,r,C,x){return g(),F(P,{gap:"30px"},{default:o(()=>[n(p,null,{default:o(()=>[u(d(e.$tr("ui.examples.props-only-wrap-single-selection-not","Props only, wrap, single selection, not required")),1)]),_:1}),n(t,{optionPadding:"4px 16px",required:!1,values:e.values1,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=i=>e.value1=i)},null,8,["values","modelValue"]),n(m),n(p,null,{default:o(()=>[u(d(e.$tr("ui.examples.props-only-slide-single-selection-required","Props only, slide, single selection, required")),1)]),_:1}),n(t,{variant:"slide",activeColor:e.ColorEnum.Success,values:e.values2,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=i=>e.value2=i)},null,8,["activeColor","values","modelValue"]),n(m),n(p,null,{default:o(()=>[u(d(e.$tr("ui.examples.props-item-template-slide-multiple-selection","Props & item template, slide, multiple selection, required")),1)]),_:1}),n(t,{variant:"slide",activeColor:e.ColorEnum.Dark,multiple:!0,values:e.values3,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=i=>e.value3=i)},{item:o(()=>[n(y,{appendIcon:"mdi-ski-water"})]),_:1},8,["activeColor","values","modelValue"]),n(m),n(p,null,{default:o(()=>[u(d(e.$tr("ui.examples.default-template-slide-single-selection-not","Default template, slide, single selection, not required")),1)]),_:1}),n(t,{padding:"8px",gap:"8px",modelValue:e.value4},{default:o(()=>[(g(!0),q(E,null,b(e.signals,i=>(g(),F(y,{key:i.id,icon:i.icon,color:e.signalColor(i.id),onClick:a=>e.toggleSignal(i.id)},null,8,["icon","color","onClick"]))),128))]),_:1},8,["modelValue"]),n(m),n(p,null,{default:o(()=>[u(d(e.$tr("ui.examples.props-only-full-width","Props only, full width")),1)]),_:1}),n(t,{variant:"fullwidth",required:!1,values:e.values5,modelValue:e.value5,"onUpdate:modelValue":l[3]||(l[3]=i=>e.value5=i)},null,8,["values","modelValue"])]),_:1})}const z=G(L,[["render",j]]),H=`<template>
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

export default defineComponent({
  name: "OptionGroupVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>(["0"]);
    const value4 = ref<string | null>("0");
    const value5 = ref<number | null>(null);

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
      values1,
      values2,
      values3,
      values5,
      signalColor,
      toggleSignal
    };
  }
});
<\/script>
`,ye={title:"Shared/Components/OptionGroup",component:t,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},c={args:{values:[{id:"1",label:"One"},{id:"2",label:"Two"},{id:"3",label:"Three"}],modelValue:"1"}},v={render:()=>D(z),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},we=["Default","Variations"];var w,V,h;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    values: [
      { id: "1", label: "One" },
      { id: "2", label: "Two" },
      { id: "3", label: "Three" }
    ],
    modelValue: "1"
  }
}`,...(h=(V=c.parameters)==null?void 0:V.docs)==null?void 0:h.source}}};var O,$,k;v.parameters={...v.parameters,docs:{...(O=v.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => h(OptionGroupVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: OptionGroupVariationsSource } } }
}`,...(k=($=v.parameters)==null?void 0:$.docs)==null?void 0:k.source}}};export{c as Default,v as Variations,we as __namedExportsOrder,ye as default};
