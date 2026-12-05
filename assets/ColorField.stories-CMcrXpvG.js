import{ag as b,r as i,ah as S,ao as $,ai as g,ak as D,b as a,A as w}from"./iframe-CTGJ999y.js";import{F as t}from"./FSColorField-BPe9-Tkx.js";import{F as h}from"./FSCol-CyzNIZtc.js";import{_ as p}from"./FSDivider-BTo-OxiR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSpan-DjgYHPTN.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useColors-DMbWQhWE.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./VProgressCircular-CNqPFnao.js";import"./color-CrtKpKh_.js";import"./intersectionObserver-CRRJyIGA.js";import"./size-EMVy5Yhj.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./FSText-DyHD-Cuu.js";import"./FSMenu-Dbc06Mzt.js";import"./VMenu-DNPCrgL-.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./anchor-DfzNPNkh.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./transition-tS_9Udhu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./VBtn-BfXk30cC.js";import"./border-CrIG6yb7.js";import"./density-DuAIjBIs.js";import"./elevation-CHOzWQ59.js";import"./rounded-D3Z7T7lV.js";import"./variant-DVY32myd.js";import"./group-Dw12Lgju.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./position-Bb-wFA7S.js";import"./index-B-ZQox0K.js";import"./VSlider-DQ1q0pVr.js";import"./VSliderTrack-C89g-OYW.js";import"./index-BI76OI2z.js";import"./VInput-OrlgBXV-.js";import"./VLabel-mndI3ltD.js";const B=b({name:"ColorFieldVariations",setup(){const o=i("something"),e=i(1),s=i("#00FF12"),m=i(.2),d=i("primary"),u=i(1),r=i("primary"),C=i(.5);return{opacity1:e,opacity2:m,opacity3:u,opacity4:C,value1:o,value2:s,value3:d,value4:r}}});function U(o,e,s,m,d,u){return $(),g(h,null,{default:D(()=>[a(t,{label:o.$tr("ui.examples.color","Color"),allowOpacity:!1,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=r=>o.value1=r),opacityValue:o.opacity1,"onUpdate:opacityValue":e[1]||(e[1]=r=>o.opacity1=r)},null,8,["label","modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.required-color-with-description","Required color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:"300px",modelValue:o.value2,"onUpdate:modelValue":e[2]||(e[2]=r=>o.value2=r),opacityValue:o.opacity2,"onUpdate:opacityValue":e[3]||(e[3]=r=>o.opacity2=r)},null,8,["label","description","modelValue","opacityValue"]),a(p),a(t,{hideHeader:!0,onlyBaseColors:!1,modelValue:o.value3,"onUpdate:modelValue":e[4]||(e[4]=r=>o.value3=r),opacityValue:o.opacity3,"onUpdate:opacityValue":e[5]||(e[5]=r=>o.opacity3=r)},null,8,["modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.base-color-picker","Base color picker"),disabled:!0,onlyBaseColors:!1,description:o.$tr("ui.examples.description-for-this-field","Description for this field"),modelValue:o.value4,"onUpdate:modelValue":e[6]||(e[6]=r=>o.value4=r),opacityValue:o.opacity4,"onUpdate:opacityValue":e[7]||(e[7]=r=>o.opacity4=r)},null,8,["label","description","modelValue","opacityValue"])]),_:1})}const k=S(B,[["render",U]]),q=`<template>
  <FSCol>
    <FSColorField
      :label="$tr('ui.examples.color', 'Color')"
      :allowOpacity="false"
      v-model="value1"
      v-model:opacityValue="opacity1"
    />
    <FSDivider />
    <FSColorField
      :label="$tr('ui.examples.required-color-with-description', 'Required color, with description')"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      :required="true"
      maxWidth="300px"
      v-model="value2"
      v-model:opacityValue="opacity2"
    />
    <FSDivider />
    <FSColorField
      :hideHeader="true"
      :onlyBaseColors="false"
      v-model="value3"
      v-model:opacityValue="opacity3"
    />
    <FSDivider />
    <FSColorField
      :label="$tr('ui.examples.base-color-picker', 'Base color picker')"
      :disabled="true"
      :onlyBaseColors="false"
      :description="$tr('ui.examples.description-for-this-field', 'Description for this field')"
      v-model="value4"
      v-model:opacityValue="opacity4"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "ColorFieldVariations",
  setup() {
    const value1 = ref("something");
    const opacity1 = ref(1);
    const value2 = ref("#00FF12");
    const opacity2 = ref(0.2);
    const value3 = ref("primary");
    const opacity3 = ref(1);
    const value4 = ref("primary");
    const opacity4 = ref(0.5);

    return {
      opacity1,
      opacity2,
      opacity3,
      opacity4,
      value1,
      value2,
      value3,
      value4
    };
  }
});
<\/script>
`,Bo={title:"Shared/Components/Input fields/ColorField",component:t,tags:["autodocs"],argTypes:{}},l={args:{label:"Color",allowOpacity:!1}},n={render:()=>w(k),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},Uo=["Default","Variations"];var c,y,f;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Color",
    allowOpacity: false
  }
}`,...(f=(y=l.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var v,V,F;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ColorFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorFieldVariationsSource } } }
}`,...(F=(V=n.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};export{l as Default,n as Variations,Uo as __namedExportsOrder,Bo as default};
