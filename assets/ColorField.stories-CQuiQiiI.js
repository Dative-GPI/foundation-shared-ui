import{aa as b,r as i,af as S,am as $,ag as g,ai as D,b as a,A as w}from"./iframe-D-Lm1ZSB.js";import{F as t}from"./FSColorField-Dn0g1nyV.js";import{F as B}from"./FSCol-Dhfbj6jn.js";import{_ as p}from"./FSDivider-DH1eAgzW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-C7ATNmjV.js";import"./FSSpan-D1Gg2fZl.js";import"./useBreakpoints-BDWaL2c-.js";import"./useSlots-CGiAkX1m.js";import"./FSRow-BbuXmPKh.js";import"./css-WAlZBjis.js";import"./useColors-7DlMpR-s.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./VProgressCircular-2GgbkSvj.js";import"./color-Dn05MXIw.js";import"./intersectionObserver-Dh3z5og5.js";import"./size-DpIwAbtt.js";import"./FSIcon-3DroAcs3.js";import"./VIcon-Ni5f6OF3.js";import"./FSText-KUhZRMY_.js";import"./FSMenu-Bx2pp_V2.js";import"./VMenu-BIT6Xmha.js";import"./VOverlay-BrYByvNc.js";import"./easing-DY7PVvcf.js";import"./anchor-RG79y_xj.js";import"./lazy-DxYvXh6p.js";import"./router-B8aW_YU5.js";import"./scopeId-ozRD-iDR.js";import"./transition-oDenVfbm.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition--9x4uNxZ.js";import"./VDefaultsProvider-BCuxqd4x.js";import"./VBtn-Dz3g9vOj.js";import"./border-_jP9IVAV.js";import"./density-CLLpncyX.js";import"./elevation-fU45MskV.js";import"./rounded-CtzIO5kl.js";import"./variant-Ce_A6UMl.js";import"./group-D50vDqz0.js";import"./loader-C2WMh4vi.js";import"./VProgressLinear-BNfm_e3K.js";import"./position-y70WVV6i.js";import"./index-5TXHSCBV.js";import"./VSlider-DgUcxyjY.js";import"./VSliderTrack-DLkbdSDc.js";import"./index-DTDTfZix.js";import"./VInput-C-cFOsq3.js";import"./VLabel-VnTgF_Sj.js";const U=b({name:"ColorFieldVariations",setup(){const o=i("something"),e=i(1),s=i("#00FF12"),m=i(.2),d=i("primary"),u=i(1),r=i("primary"),C=i(.5);return{opacity1:e,opacity2:m,opacity3:u,opacity4:C,value1:o,value2:s,value3:d,value4:r}}});function h(o,e,s,m,d,u){return $(),g(B,null,{default:D(()=>[a(t,{label:o.$tr("ui.examples.color","Color"),allowOpacity:!1,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=r=>o.value1=r),opacityValue:o.opacity1,"onUpdate:opacityValue":e[1]||(e[1]=r=>o.opacity1=r)},null,8,["label","modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.required-color-with-description","Required color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:"300px",modelValue:o.value2,"onUpdate:modelValue":e[2]||(e[2]=r=>o.value2=r),opacityValue:o.opacity2,"onUpdate:opacityValue":e[3]||(e[3]=r=>o.opacity2=r)},null,8,["label","description","modelValue","opacityValue"]),a(p),a(t,{hideHeader:!0,onlyBaseColors:!1,modelValue:o.value3,"onUpdate:modelValue":e[4]||(e[4]=r=>o.value3=r),opacityValue:o.opacity3,"onUpdate:opacityValue":e[5]||(e[5]=r=>o.opacity3=r)},null,8,["modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.base-color-picker","Base color picker"),disabled:!0,onlyBaseColors:!1,description:o.$tr("ui.examples.description-for-this-field","Description for this field"),modelValue:o.value4,"onUpdate:modelValue":e[6]||(e[6]=r=>o.value4=r),opacityValue:o.opacity4,"onUpdate:opacityValue":e[7]||(e[7]=r=>o.opacity4=r)},null,8,["label","description","modelValue","opacityValue"])]),_:1})}const k=S(U,[["render",h]]),q=`<template>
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
`,Uo={title:"Shared/Components/Input fields/ColorField",component:t,tags:["autodocs"],argTypes:{}},l={args:{label:"Color",allowOpacity:!1}},n={render:()=>w(k),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},ho=["Default","Variations"];var c,f,y;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Color",
    allowOpacity: false
  }
}`,...(y=(f=l.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var v,V,F;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ColorFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorFieldVariationsSource } } }
}`,...(F=(V=n.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};export{l as Default,n as Variations,ho as __namedExportsOrder,Uo as default};
