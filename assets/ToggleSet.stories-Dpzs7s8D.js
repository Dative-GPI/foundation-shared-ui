import{aa as $,r as a,af as q,am as g,ag as C,ai as t,b as o,an as s,ao as u,aj as D,ak as I,F as P,au as K,A as L}from"./iframe-CqaQTXhi.js";import{F as r}from"./FSToggleSet-BXxMcn-N.js";import{C as c}from"./useColors-CW83VpO0.js";import{_ as S}from"./FSButton-DCNW1ZiI.js";import{F as B}from"./FSCol-Cwu5D1SH.js";import{_ as v}from"./FSDivider-BcLxpHxi.js";import{_ as m}from"./FSText-D37cMHUP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./css-CTi5GDz8.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSWrapGroup-BX7fND-5.js";import"./VInput-CUxohOSp.js";import"./transition-cZksfqAw.js";import"./density-HjwagAH_.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSSpan-Cigt6HQ5.js";import"./FSIcon-BsqnJI98.js";import"./FSCard-DJEuwrFk.js";import"./FSRow-KyG-G4t4.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";const x=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Choice number ${e+1}`})),A=[{id:"1",prependIcon:"mdi-home-thermometer-outline",label:"Keep at room temperature"},{id:"2",prependIcon:"mdi-pool-thermometer",label:"Keep just nice for skinny dipping"},{id:"3",prependIcon:"mdi-snowflake-thermometer",label:"Keep cool"},{id:"4",prependIcon:"mdi-sun-thermometer-outline",label:"Keep at full power of the sun"}],j=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Skier ${e+1}`})),O=[{id:"0",icon:"mdi-wifi-strength-off-outline"},{id:"1",icon:"mdi-wifi-strength-outline"},{id:"2",icon:"mdi-wifi-strength-1"},{id:"3",icon:"mdi-wifi-strength-2"},{id:"4",icon:"mdi-wifi-strength-3"},{id:"5",icon:"mdi-wifi-strength-4"}],U=$({name:"ToggleSetVariations",setup(){const e=a(null),l=a(null),f=a([]),i=a("0");return{ColorEnum:c,signals:O,value1:e,value2:l,value3:f,value4:i,values1:x,values2:A,values3:j,signalColor:n=>i.value===n?c.Primary:c.Light,toggleSignal:n=>{i.value=i.value===n?null:n}}}});function N(e,l,f,i,w,y){return g(),C(B,{gap:"30px"},{default:t(()=>[o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-wrap-single-selection-not","Props only, wrap, single selection, not required")),1)]),_:1}),o(r,{variant:"wrap",buttonVariant:"standard",activeVariant:"standard",buttonColor:e.ColorEnum.Light,activeColor:e.ColorEnum.Primary,multiple:!1,required:!1,values:e.values1,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=n=>e.value1=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-slide-single-selection-required","Props only, slide, single selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Success,multiple:!1,required:!0,values:e.values2,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=n=>e.value2=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-item-template-slide-multiple-selection","Props & item template, slide, multiple selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Dark,activeColor:e.ColorEnum.Light,multiple:!0,required:!0,values:e.values3,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=n=>e.value3=n)},{item:t(n=>[o(S,{appendIcon:"mdi-ski-water",variant:n.getVariant(n.item),color:n.getColor(n.item),class:D(n.getClass(n.item)),label:n.item.label,onClick:E=>n.toggle(n.item)},null,8,["variant","color","class","label","onClick"])]),_:1},8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.default-template-slide-single-selection-not","Default template, slide, single selection, not required")),1)]),_:1}),o(r,{gap:"24px",modelValue:e.value4},{default:t(()=>[(g(!0),I(P,null,K(e.signals,n=>(g(),C(S,{key:n.id,variant:"icon",icon:n.icon,color:e.signalColor(n.id),onClick:E=>e.toggleSignal(n.id)},null,8,["icon","color","onClick"]))),128))]),_:1},8,["modelValue"])]),_:1})}const W=q(U,[["render",N]]),z=`<template>
  <FSCol
    gap="30px"
  >
    <FSText>
      {{ $tr("ui.examples.props-only-wrap-single-selection-not", "Props only, wrap, single selection, not required") }}
    </FSText>
    <FSToggleSet
      variant="wrap"
      buttonVariant="standard"
      activeVariant="standard"
      :buttonColor="ColorEnum.Light"
      :activeColor="ColorEnum.Primary"
      :multiple="false"
      :required="false"
      :values="values1"
      v-model="value1"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-only-slide-single-selection-required", "Props only, slide, single selection, required") }}
    </FSText>
    <FSToggleSet
      variant="slide"
      buttonVariant="standard"
      activeVariant="full"
      :buttonColor="ColorEnum.Warning"
      :activeColor="ColorEnum.Success"
      :multiple="false"
      :required="true"
      :values="values2"
      v-model="value2"
    />
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.props-item-template-slide-multiple-selection", "Props & item template, slide, multiple selection, required") }}
    </FSText>
    <FSToggleSet
      variant="slide"
      buttonVariant="standard"
      activeVariant="full"
      :buttonColor="ColorEnum.Dark"
      :activeColor="ColorEnum.Light"
      :multiple="true"
      :required="true"
      :values="values3"
      v-model="value3"
    >
      <template
        #item="props"
      >
        <FSButton
          appendIcon="mdi-ski-water"
          :variant="props.getVariant(props.item)"
          :color="props.getColor(props.item)"
          :class="props.getClass(props.item)"
          :label="props.item.label"
          @click="props.toggle(props.item)"
        />
      </template>
    </FSToggleSet>
    <FSDivider />
    <FSText>
      {{ $tr("ui.examples.default-template-slide-single-selection-not", "Default template, slide, single selection, not required") }}
    </FSText>
    <FSToggleSet
      gap="24px"
      :modelValue="value4"
    >
      <FSButton
        v-for="signal in signals"
        :key="signal.id"
        variant="icon"
        :icon="signal.icon"
        :color="signalColor(signal.id)"
        @click="toggleSignal(signal.id)"
      />
    </FSToggleSet>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

const values1 = [...Array(10).keys()].map((i) => ({
  id: i.toString(),
  label: \`Choice number \${i + 1}\`
}));
const values2 = [{
  id: "1",
  prependIcon: "mdi-home-thermometer-outline",
  label: "Keep at room temperature"
}, {
  id: "2",
  prependIcon: "mdi-pool-thermometer",
  label: "Keep just nice for skinny dipping"
}, {
  id: "3",
  prependIcon: "mdi-snowflake-thermometer",
  label: "Keep cool"
}, {
  id: "4",
  prependIcon: "mdi-sun-thermometer-outline",
  label: "Keep at full power of the sun"
}];
const values3 = [...Array(10).keys()].map((i) => ({
  id: i.toString(),
  label: \`Skier \${i + 1}\`
}));
const signals = [
  { id: "0", icon: "mdi-wifi-strength-off-outline" },
  { id: "1", icon: "mdi-wifi-strength-outline" },
  { id: "2", icon: "mdi-wifi-strength-1" },
  { id: "3", icon: "mdi-wifi-strength-2" },
  { id: "4", icon: "mdi-wifi-strength-3" },
  { id: "5", icon: "mdi-wifi-strength-4" }
];

export default defineComponent({
  name: "ToggleSetVariations",
  setup() {
    const value1 = ref<string | null>(null);
    const value2 = ref<string | null>(null);
    const value3 = ref<string[]>([]);
    const value4 = ref<string | null>("0");

    const signalColor = (id: string): ColorEnum => {
      return value4.value === id ? ColorEnum.Primary : ColorEnum.Light;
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
      values1,
      values2,
      values3,
      signalColor,
      toggleSignal
    };
  }
});
<\/script>
`,Fe={title:"Shared/Components/ToggleSet",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{values:[{id:"1",label:"One"},{id:"2",label:"Two"},{id:"3",label:"Three"}],modelValue:"1"}},p={render:()=>L(W),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},Te=["Default","Variations"];var b,V,h;d.parameters={...d.parameters,docs:{...(b=d.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    values: [
      { id: "1", label: "One" },
      { id: "2", label: "Two" },
      { id: "3", label: "Three" }
    ],
    modelValue: "1"
  }
}`,...(h=(V=d.parameters)==null?void 0:V.docs)==null?void 0:h.source}}};var F,T,k;p.parameters={...p.parameters,docs:{...(F=p.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => h(ToggleSetVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ToggleSetVariationsSource } } }
}`,...(k=(T=p.parameters)==null?void 0:T.docs)==null?void 0:k.source}}};export{d as Default,p as Variations,Te as __namedExportsOrder,Fe as default};
