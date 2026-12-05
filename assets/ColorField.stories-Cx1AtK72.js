import{aa as b,r as i,af as S,am as $,ag as g,ai as D,b as a,A as w}from"./iframe-De564Lvy.js";import{F as t}from"./FSColorField-Wqu1PQEF.js";import{F as B}from"./FSCol-DWYCFRJ_.js";import{_ as p}from"./FSDivider-ClaeVaXt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useSlots-BcFBxyLv.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useColors-BWhAc6hj.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./FSIcon-jJ3SMmGH.js";import"./VIcon-CSI-R79Y.js";import"./FSText-CNxgkCgG.js";import"./FSMenu-CoNazeOS.js";import"./VMenu-DO-Omwql.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./VBtn-CHsOhFQP.js";import"./border-xqhRW8E0.js";import"./density-Bl9AYoQi.js";import"./elevation-CXA75yB2.js";import"./rounded-CAyt5aWE.js";import"./variant-dau4E0HH.js";import"./group-ChN9oS04.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./position-CtsBhOvI.js";import"./index-CvTcGn1x.js";import"./VSlider-DWlnbi6B.js";import"./VSliderTrack-CtHrDDul.js";import"./index-VQR60qMC.js";import"./VInput-DewRWV_j.js";import"./VLabel-sK8Ev69S.js";const U=b({name:"ColorFieldVariations",setup(){const o=i("something"),e=i(1),s=i("#00FF12"),m=i(.2),d=i("primary"),u=i(1),r=i("primary"),C=i(.5);return{opacity1:e,opacity2:m,opacity3:u,opacity4:C,value1:o,value2:s,value3:d,value4:r}}});function h(o,e,s,m,d,u){return $(),g(B,null,{default:D(()=>[a(t,{label:o.$tr("ui.examples.color","Color"),allowOpacity:!1,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=r=>o.value1=r),opacityValue:o.opacity1,"onUpdate:opacityValue":e[1]||(e[1]=r=>o.opacity1=r)},null,8,["label","modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.required-color-with-description","Required color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:"300px",modelValue:o.value2,"onUpdate:modelValue":e[2]||(e[2]=r=>o.value2=r),opacityValue:o.opacity2,"onUpdate:opacityValue":e[3]||(e[3]=r=>o.opacity2=r)},null,8,["label","description","modelValue","opacityValue"]),a(p),a(t,{hideHeader:!0,onlyBaseColors:!1,modelValue:o.value3,"onUpdate:modelValue":e[4]||(e[4]=r=>o.value3=r),opacityValue:o.opacity3,"onUpdate:opacityValue":e[5]||(e[5]=r=>o.opacity3=r)},null,8,["modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.base-color-picker","Base color picker"),disabled:!0,onlyBaseColors:!1,description:o.$tr("ui.examples.description-for-this-field","Description for this field"),modelValue:o.value4,"onUpdate:modelValue":e[6]||(e[6]=r=>o.value4=r),opacityValue:o.opacity4,"onUpdate:opacityValue":e[7]||(e[7]=r=>o.opacity4=r)},null,8,["label","description","modelValue","opacityValue"])]),_:1})}const k=S(U,[["render",h]]),q=`<template>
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
