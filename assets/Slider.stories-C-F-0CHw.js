import{ah as b,r as i,am as C,at as w,an as g,ap as x,b as o,B as y,s as k}from"./iframe-CBSP965r.js";import{_ as l}from"./FSSlider-Y9mGNjmR.js";import{C as E}from"./useColors-B9Ga33B2.js";import{F as $}from"./FSCol-C6hAAl5_.js";import{_ as m}from"./FSDivider-PeXeu37P.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BKKDkAVt.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useRules-DHEvbS3S.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./attrs-MHE5gvkP.js";import"./VSlider-BoSyL1HE.js";import"./VSliderTrack-9GuV5qjD.js";import"./elevation-DcLv3nwd.js";import"./index-ALzfwDaQ.js";import"./rounded-CvjzUscB.js";import"./VLabel-BOd7wQti.js";import"./FSText-al-eTlJz.js";const F=b({name:"SliderVariations",setup(){const e=i(0),a=i(5),n=i(15),d=i(50);return{ColorEnum:E,value1:e,value2:a,value3:n,value4:d}}});function h(e,a,n,d,T,O){return w(),g($,null,{default:x(()=>[o(l,{label:e.$tr("ui.examples.slider-dark-color","Slider - dark color"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=r=>e.value1=r)},null,8,["label","modelValue"]),o(m),o(l,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.slider-min-0-max-10-step","Slider - min: 0 - max: 10 - step: 1 - primary color"),min:0,max:10,step:1,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=r=>e.value2=r)},null,8,["color","label","modelValue"]),o(m),o(l,{color:e.ColorEnum.Warning,label:e.$tr("ui.examples.required-slider-min-0-max-10","Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,showTicks:"always",min:0,max:25,step:1,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=r=>e.value3=r)},null,8,["color","label","description","modelValue"]),o(m),o(l,{label:e.$tr("ui.examples.disabled","Disabled"),disabled:!0,modelValue:e.value4,"onUpdate:modelValue":a[3]||(a[3]=r=>e.value4=r)},null,8,["label","modelValue"])]),_:1})}const U=C(F,[["render",h]]),B=`<template>
  <FSCol>
    <FSSlider
      :label="$tr('ui.examples.slider-dark-color', 'Slider - dark color')"
      v-model="value1"
    />
    <FSDivider />
    <FSSlider
      :color="ColorEnum.Primary"
      :label="$tr('ui.examples.slider-min-0-max-10-step', 'Slider - min: 0 - max: 10 - step: 1 - primary color')"
      :min="0"
      :max="10"
      :step="1"
      v-model="value2"
    />
    <FSDivider />
    <FSSlider
      :color="ColorEnum.Warning"
      :label="$tr('ui.examples.required-slider-min-0-max-10', 'Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      showTicks="always"
      :min="0"
      :max="25"
      :step="1"
      v-model="value3"
    />
    <FSDivider />
    <FSSlider
      :label="$tr('ui.examples.disabled', 'Disabled')"
      :disabled="true"
      v-model="value4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

import { ColorEnum } from "@dative-gpi/foundation-shared-components/models";

export default defineComponent({
  name: "SliderVariations",
  setup() {
    const value1 = ref(0);
    const value2 = ref(5);
    const value3 = ref(15);
    const value4 = ref(50);

    return {
      ColorEnum,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`;k();const{expect:p,fn:D}=__STORYBOOK_MODULE_TEST__,me={title:"Shared/Components/Slider",component:l,tags:["autodocs"],argTypes:{}},t={render:()=>y(U),parameters:{controls:{disable:!0},docs:{source:{code:B}}}},s={args:{label:"Volume",min:0,max:10,step:1,modelValue:5,"onUpdate:modelValue":D()},play:async({canvas:e,userEvent:a,args:n})=>{await a.click(await e.findByRole("slider")),await a.keyboard("{ArrowRight}"),await p(n["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(n["onUpdate:modelValue"]).toHaveBeenCalledWith(6)}},de=["Variations","ChangeEmitsOnce"];var u,c,v;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => h(SliderVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: SliderVariationsSource } } }
}`,...(v=(c=t.parameters)==null?void 0:c.docs)==null?void 0:v.source}}};var f,S,V;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    label: "Volume",
    min: 0,
    max: 10,
    step: 1,
    modelValue: 5,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("slider"));
    await userEvent.keyboard("{ArrowRight}");
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(6);
  }
}`,...(V=(S=s.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};export{s as ChangeEmitsOnce,t as Variations,de as __namedExportsOrder,me as default};
