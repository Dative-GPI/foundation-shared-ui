import{af as b,r as i,ak as S,ar as $,al as D,an as g,b as a,B as w}from"./iframe-B2tmmtrZ.js";import{F as t}from"./FSColorField-BGxXyUbt.js";import{F as B}from"./FSCol-BZAyVGY5.js";import{_ as p}from"./FSDivider-N1Ycm3Ts.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-53jy7ulj.js";import"./FSSpan-TFmrMckI.js";import"./useBreakpoints-BgKkZEs2.js";import"./useSlots-DjUAJY28.js";import"./FSRow-D6vQm9fv.js";import"./css-CxUcJr3i.js";import"./useRules-0auqTLxy.js";import"./useColors-CjOonG2V.js";import"./VInput-BF5cV1lj.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./index-D3lThSxs.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./FSCard-DYwToATe.js";import"./FSRouterLink-DeouOJ8A.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./FSIcon-NesiT0Qb.js";import"./FSText-CKBDuNBO.js";import"./FSMenu-BXwq5aTE.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CpaOwXbK.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./anchor-Bog-mXrk.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./VDefaultsProvider-BhzperQm.js";import"./VBtn-DvtzVRRj.js";import"./border-PimBN43Z.js";import"./elevation-DWJKMoZ7.js";import"./rounded-B7yX6N47.js";import"./variant-CO6FEdyG.js";import"./group-B7j21ldN.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./position-BagPsdaV.js";import"./index-D_wKekIb.js";import"./VSlider-DaNhbrWk.js";import"./VSliderTrack-COXmsPgi.js";import"./VLabel-Bp3pqAvw.js";const U=b({name:"ColorFieldVariations",setup(){const o=i("something"),e=i(1),s=i("#00FF12"),m=i(.2),d=i("primary"),u=i(1),r=i("primary"),C=i(.5);return{opacity1:e,opacity2:m,opacity3:u,opacity4:C,value1:o,value2:s,value3:d,value4:r}}});function h(o,e,s,m,d,u){return $(),D(B,null,{default:g(()=>[a(t,{label:o.$tr("ui.examples.color","Color"),allowOpacity:!1,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=r=>o.value1=r),opacityValue:o.opacity1,"onUpdate:opacityValue":e[1]||(e[1]=r=>o.opacity1=r)},null,8,["label","modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.required-color-with-description","Required color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:"300px",modelValue:o.value2,"onUpdate:modelValue":e[2]||(e[2]=r=>o.value2=r),opacityValue:o.opacity2,"onUpdate:opacityValue":e[3]||(e[3]=r=>o.opacity2=r)},null,8,["label","description","modelValue","opacityValue"]),a(p),a(t,{hideHeader:!0,onlyBaseColors:!1,modelValue:o.value3,"onUpdate:modelValue":e[4]||(e[4]=r=>o.value3=r),opacityValue:o.opacity3,"onUpdate:opacityValue":e[5]||(e[5]=r=>o.opacity3=r)},null,8,["modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.base-color-picker","Base color picker"),disabled:!0,onlyBaseColors:!1,description:o.$tr("ui.examples.description-for-this-field","Description for this field"),modelValue:o.value4,"onUpdate:modelValue":e[6]||(e[6]=r=>o.value4=r),opacityValue:o.opacity4,"onUpdate:opacityValue":e[7]||(e[7]=r=>o.opacity4=r)},null,8,["label","description","modelValue","opacityValue"])]),_:1})}const k=S(U,[["render",h]]),q=`<template>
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
`,ko={title:"Shared/Components/Input fields/ColorField",component:t,tags:["autodocs"],argTypes:{}},l={args:{label:"Color",allowOpacity:!1}},n={render:()=>w(k),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},qo=["Default","Variations"];var c,f,y;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Color",
    allowOpacity: false
  }
}`,...(y=(f=l.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var v,V,F;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ColorFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorFieldVariationsSource } } }
}`,...(F=(V=n.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};export{l as Default,n as Variations,qo as __namedExportsOrder,ko as default};
