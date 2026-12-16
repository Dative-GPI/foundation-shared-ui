import{af as I,r as a,ak as P,ar as c,al as S,an as t,b as o,as as s,at as u,ao as K,ap as B,F as L,az as x,B as A}from"./iframe-DroBzPkr.js";import{F as r}from"./FSToggleSet-DhtjJ14D.js";import{C as g}from"./useColors-C-alLrGn.js";import{_ as b}from"./FSButton-Dl3kH6aE.js";import{F as O}from"./FSCol-Dz7iMIFH.js";import{_ as v}from"./FSDivider-CdC3nMxj.js";import{_ as m}from"./FSText-vgHZ-RwU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./css-CJa-9T-X.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSWrapGroup-BA8hN6qn.js";import"./VInput-B2Dw3prb.js";import"./transition-D8RmgN6H.js";import"./density-BKysrYra.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./FSCard-CQrRD5Y9.js";import"./FSRow-BGc1z4Ma.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";const U=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Choice number ${e+1}`})),j=[{id:"1",prependIcon:"mdi-home-thermometer-outline",label:"Keep at room temperature"},{id:"2",prependIcon:"mdi-pool-thermometer",label:"Keep just nice for skinny dipping"},{id:"3",prependIcon:"mdi-snowflake-thermometer",label:"Keep cool"},{id:"4",prependIcon:"mdi-sun-thermometer-outline",label:"Keep at full power of the sun"}],z=[...Array(10).keys()].map(e=>({id:e.toString(),label:`Skier ${e+1}`})),N=[{id:"0",icon:"mdi-wifi-strength-off-outline"},{id:"1",icon:"mdi-wifi-strength-outline"},{id:"2",icon:"mdi-wifi-strength-1"},{id:"3",icon:"mdi-wifi-strength-2"},{id:"4",icon:"mdi-wifi-strength-3"},{id:"5",icon:"mdi-wifi-strength-4"}],W=I({name:"ToggleSetVariations",setup(){const e=a(null),l=a(null),f=a([]),i=a("0");return{ColorEnum:g,signals:N,value1:e,value2:l,value3:f,value4:i,values1:U,values2:j,values3:z,signalColor:n=>i.value===n?g.Primary:g.Light,toggleSignal:n=>{i.value=i.value===n?null:n}}}});function G(e,l,f,i,y,E){return c(),S(O,{gap:"30px"},{default:t(()=>[o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-wrap-single-selection-not","Props only, wrap, single selection, not required")),1)]),_:1}),o(r,{variant:"wrap",buttonVariant:"standard",activeVariant:"standard",buttonColor:e.ColorEnum.Light,activeColor:e.ColorEnum.Primary,multiple:!1,required:!1,values:e.values1,modelValue:e.value1,"onUpdate:modelValue":l[0]||(l[0]=n=>e.value1=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-only-slide-single-selection-required","Props only, slide, single selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Warning,activeColor:e.ColorEnum.Success,multiple:!1,required:!0,values:e.values2,modelValue:e.value2,"onUpdate:modelValue":l[1]||(l[1]=n=>e.value2=n)},null,8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.props-item-template-slide-multiple-selection","Props & item template, slide, multiple selection, required")),1)]),_:1}),o(r,{variant:"slide",buttonVariant:"standard",activeVariant:"full",buttonColor:e.ColorEnum.Dark,activeColor:e.ColorEnum.Light,multiple:!0,required:!0,values:e.values3,modelValue:e.value3,"onUpdate:modelValue":l[2]||(l[2]=n=>e.value3=n)},{item:t(({item:n,getVariant:C,getColor:$,getClass:q,toggle:D})=>[o(b,{appendIcon:"mdi-ski-water",variant:C(n),color:$(n),class:K(q(n)),label:n.label,onClick:M=>D(n)},null,8,["variant","color","class","label","onClick"])]),_:1},8,["buttonColor","activeColor","values","modelValue"]),o(v),o(m,null,{default:t(()=>[s(u(e.$tr("ui.examples.default-template-slide-single-selection-not","Default template, slide, single selection, not required")),1)]),_:1}),o(r,{gap:"24px",modelValue:e.value4},{default:t(()=>[(c(!0),B(L,null,x(e.signals,n=>(c(),S(b,{key:n.id,variant:"icon",icon:n.icon,color:e.signalColor(n.id),onClick:C=>e.toggleSignal(n.id)},null,8,["icon","color","onClick"]))),128))]),_:1},8,["modelValue"])]),_:1})}const H=P(W,[["render",G]]),J=`<template>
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
        #item="{ item, getVariant, getColor, getClass, toggle }"
      >
        <FSButton
          appendIcon="mdi-ski-water"
          :variant="getVariant(item)"
          :color="getColor(item)"
          :class="getClass(item)"
          :label="item.label"
          @click="toggle(item)"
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
`,ye={title:"Shared/Components/ToggleSet",component:r,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},d={args:{values:[{id:"1",label:"One"},{id:"2",label:"Two"},{id:"3",label:"Three"}],modelValue:"1"}},p={render:()=>A(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},Ee=["Default","Variations"];var V,h,F;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    values: [
      { id: "1", label: "One" },
      { id: "2", label: "Two" },
      { id: "3", label: "Three" }
    ],
    modelValue: "1"
  }
}`,...(F=(h=d.parameters)==null?void 0:h.docs)==null?void 0:F.source}}};var T,k,w;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => h(ToggleSetVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ToggleSetVariationsSource } } }
}`,...(w=(k=p.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};export{d as Default,p as Variations,Ee as __namedExportsOrder,ye as default};
