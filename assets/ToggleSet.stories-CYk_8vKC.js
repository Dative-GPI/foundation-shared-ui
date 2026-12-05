import{ag as $,r as a,ah as q,ao as g,ai as C,ak as t,b as o,ap as s,aq as u,al as D,am as I,F as P,aw as K,A as L}from"./iframe-CTGJ999y.js";import{F as r}from"./FSToggleSet-CFmthXWd.js";import{C as c}from"./useColors-DMbWQhWE.js";import{_ as S}from"./FSButton-D-Lpw9Qj.js";import{F as B}from"./FSCol-CyzNIZtc.js";import{_ as v}from"./FSDivider-BTo-OxiR.js";import{_ as m}from"./FSText-DyHD-Cuu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./css-IlWIxs4w.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./VInput-OrlgBXV-.js";import"./transition-tS_9Udhu.js";import"./density-DuAIjBIs.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./FSCard-hSklYW75.js";import"./FSRow-CLxBRoty.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";const x=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Choice number ${e+1}`})),A=[{id:"1",prependIcon:"mdi-home-thermometer-outline",label:"Keep at room temperature"},{id:"2",prependIcon:"mdi-pool-thermometer",label:"Keep just nice for skinny dipping"},{id:"3",prependIcon:"mdi-snowflake-thermometer",label:"Keep cool"},{id:"4",prependIcon:"mdi-sun-thermometer-outline",label:"Keep at full power of the sun"}],O=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Skier ${e+1}`})),U=[{id:"0",icon:"mdi-wifi-strength-off-outline"},{id:"1",icon:"mdi-wifi-strength-outline"},{id:"2",icon:"mdi-wifi-strength-1"},{id:"3",icon:"mdi-wifi-strength-2"},{id:"4",icon:"mdi-wifi-strength-3"},{id:"5",icon:"mdi-wifi-strength-4"}],j=$({name:"ToggleSetVariations",setup(){const e=a(null),l=a(null),f=a([]),i=a("0");return{ColorEnum:c,signals:U,value1:e,value2:l,value3:f,value4:i,values1:x,values2:A,values3:O,signalColor:n=>i.value===n?c.Primary:c.Light,toggleSignal:n=>{i.value=i.value===n?null:n}}}});function N(e,l,f,i,w,y){return g(),C(B,{gap:"30px"},{default:t(()=>[o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-wrap-single-selection-not","Props only, wrap, single selection, not required")),1)]),_:1}),o(r,{variant:"wrap",buttonVariant:"standard",activeVariant:"standard",buttonColor:e.ColorEnum.Light,activeColor:e.ColorEnum.Primary,multiple:!1,required:!1,values:e.values1,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=n=>e.value1=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-slide-single-selection-required","Props only, slide, single selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Success,multiple:!1,required:!0,values:e.values2,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=n=>e.value2=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-item-template-slide-multiple-selection","Props & item template, slide, multiple selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Dark,activeColor:e.ColorEnum.Light,multiple:!0,required:!0,values:e.values3,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=n=>e.value3=n)},{item:t(n=>[o(S,{appendIcon:"mdi-ski-water",variant:n.getVariant(n.item),color:n.getColor(n.item),class:D(n.getClass(n.item)),label:n.item.label,onClick:E=>n.toggle(n.item)},null,8,["variant","color","class","label","onClick"])]),_:1},8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.default-template-slide-single-selection-not","Default template, slide, single selection, not required")),1)]),_:1}),o(r,{gap:"24px",modelValue:e.value4},{default:t(()=>[(g(!0),I(P,null,K(e.signals,n=>(g(),C(S,{key:n.id,variant:"icon",icon:n.icon,color:e.signalColor(n.id),onClick:E=>e.toggleSignal(n.id)},null,8,["icon","color","onClick"]))),128))]),_:1},8,["modelValue"])]),_:1})}const W=q(j,[["render",N]]),z=`<template>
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
