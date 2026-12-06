import{ag as b,r as i,ah as C,ao as g,ai as w,ak as x,b as o,B as k,s as y}from"./iframe-DbScePhi.js";import{F as n}from"./FSSlider-Bu7rghlW.js";import{C as E}from"./useColors-DZetX1di.js";import{F}from"./FSCol-CKZq2EvR.js";import{_ as m}from"./FSDivider-0BHQj8cp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-KxCttluq.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./useSlots-B0rU1NU8.js";import"./useRules-Cw6e8bKE.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./index-BdAzZl9u.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./attrs-MHE5gvkP.js";import"./VSlider-CA7JjDEW.js";import"./VSliderTrack-7qA4KhtK.js";import"./elevation-BrfciMWJ.js";import"./index-loGY-G00.js";import"./rounded-lfFEd5Ga.js";import"./VLabel-DrK9rMMS.js";import"./FSText-DzRySWY-.js";const $=b({name:"SliderVariations",setup(){const e=i(0),a=i(5),l=i(15),d=i(50);return{ColorEnum:E,value1:e,value2:a,value3:l,value4:d}}});function h(e,a,l,d,T,O){return g(),w(F,null,{default:x(()=>[o(n,{label:e.$tr("ui.examples.slider-dark-color","Slider - dark color"),modelValue:e.value1,"onUpdate:modelValue":a[0]||(a[0]=r=>e.value1=r)},null,8,["label","modelValue"]),o(m),o(n,{color:e.ColorEnum.Primary,label:e.$tr("ui.examples.slider-min-0-max-10-step","Slider - min: 0 - max: 10 - step: 1 - primary color"),min:0,max:10,step:1,modelValue:e.value2,"onUpdate:modelValue":a[1]||(a[1]=r=>e.value2=r)},null,8,["color","label","modelValue"]),o(m),o(n,{color:e.ColorEnum.Warning,label:e.$tr("ui.examples.required-slider-min-0-max-10","Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color"),description:e.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,showTicks:"always",min:0,max:25,step:1,modelValue:e.value3,"onUpdate:modelValue":a[2]||(a[2]=r=>e.value3=r)},null,8,["color","label","description","modelValue"]),o(m),o(n,{label:e.$tr("ui.examples.disabled","Disabled"),disabled:!0,modelValue:e.value4,"onUpdate:modelValue":a[3]||(a[3]=r=>e.value4=r)},null,8,["label","modelValue"])]),_:1})}const U=C($,[["render",h]]),B=`<template>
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
`;y();const{expect:p,fn:D}=__STORYBOOK_MODULE_TEST__,se={title:"Shared/Components/Slider",component:n,tags:["autodocs"],argTypes:{}},t={render:()=>k(U),parameters:{controls:{disable:!0},docs:{source:{code:B}}}},s={args:{label:"Volume",min:0,max:10,step:1,modelValue:5,"onUpdate:modelValue":D()},play:async({canvas:e,userEvent:a,args:l})=>{await a.click(await e.findByRole("slider")),await a.keyboard("{ArrowRight}"),await p(l["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(l["onUpdate:modelValue"]).toHaveBeenCalledWith(6)}},me=["Variations","ChangeEmitsOnce"];var u,c,v;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(V=(S=s.parameters)==null?void 0:S.docs)==null?void 0:V.source}}};export{s as ChangeEmitsOnce,t as Variations,me as __namedExportsOrder,se as default};
