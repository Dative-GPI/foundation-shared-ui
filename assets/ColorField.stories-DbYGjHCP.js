import{ac as b,r as i,ah as S,ao as $,ai as D,ak as g,b as a,B as w}from"./iframe-CZvzSczF.js";import{F as t}from"./FSColorField-Ddfgoamt.js";import{F as B}from"./FSCol-CLCV9I-L.js";import{_ as p}from"./FSDivider-DbhsKkiC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSpan-DFQUkiZb.js";import"./useBreakpoints-BcnbFaOV.js";import"./useSlots-BZcqdxTB.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useRules-BpTpQiaU.js";import"./useColors-DzcpmsPr.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./index-mr02Il3N.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./FSIcon-ohhqx6-S.js";import"./FSText-B-7ceX49.js";import"./FSMenu-CCAM-xFI.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CbGVBOPp.js";import"./VOverlay-BX4pko_g.js";import"./easing-DY7PVvcf.js";import"./anchor-Bk8QdqYZ.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CWOoxflm.js";import"./VDefaultsProvider-CL09IEWS.js";import"./VBtn-COiJTq1E.js";import"./border-D4EBdGBo.js";import"./elevation-BYBJa_Vl.js";import"./rounded-DFOzOPj2.js";import"./variant-BeoxDPGN.js";import"./group-DlhtRY7A.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./position-NDj-2Iol.js";import"./index-BCbvzlH2.js";import"./VSlider-Ct8NRMmo.js";import"./VSliderTrack-DVwS7NRX.js";import"./VLabel-C5WE9YmI.js";const h=b({name:"ColorFieldVariations",setup(){const o=i("something"),e=i(1),s=i("#00FF12"),m=i(.2),d=i("primary"),u=i(1),r=i("primary"),C=i(.5);return{opacity1:e,opacity2:m,opacity3:u,opacity4:C,value1:o,value2:s,value3:d,value4:r}}});function U(o,e,s,m,d,u){return $(),D(B,null,{default:g(()=>[a(t,{label:o.$tr("ui.examples.color","Color"),allowOpacity:!1,modelValue:o.value1,"onUpdate:modelValue":e[0]||(e[0]=r=>o.value1=r),opacityValue:o.opacity1,"onUpdate:opacityValue":e[1]||(e[1]=r=>o.opacity1=r)},null,8,["label","modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.required-color-with-description","Required color, with description"),description:o.$tr("ui.examples.description-for-this-field","Description for this field"),required:!0,maxWidth:"300px",modelValue:o.value2,"onUpdate:modelValue":e[2]||(e[2]=r=>o.value2=r),opacityValue:o.opacity2,"onUpdate:opacityValue":e[3]||(e[3]=r=>o.opacity2=r)},null,8,["label","description","modelValue","opacityValue"]),a(p),a(t,{hideHeader:!0,onlyBaseColors:!1,modelValue:o.value3,"onUpdate:modelValue":e[4]||(e[4]=r=>o.value3=r),opacityValue:o.opacity3,"onUpdate:opacityValue":e[5]||(e[5]=r=>o.opacity3=r)},null,8,["modelValue","opacityValue"]),a(p),a(t,{label:o.$tr("ui.examples.base-color-picker","Base color picker"),disabled:!0,onlyBaseColors:!1,description:o.$tr("ui.examples.description-for-this-field","Description for this field"),modelValue:o.value4,"onUpdate:modelValue":e[6]||(e[6]=r=>o.value4=r),opacityValue:o.opacity4,"onUpdate:opacityValue":e[7]||(e[7]=r=>o.opacity4=r)},null,8,["label","description","modelValue","opacityValue"])]),_:1})}const k=S(h,[["render",U]]),q=`<template>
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
`,ko={title:"Shared/Components/Input fields/ColorField",component:t,tags:["autodocs"],argTypes:{}},l={args:{label:"Color",allowOpacity:!1}},n={render:()=>w(k),parameters:{controls:{disable:!0},docs:{source:{code:q}}}},qo=["Default","Variations"];var c,y,f;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    label: "Color",
    allowOpacity: false
  }
}`,...(f=(y=l.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var v,V,F;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ColorFieldVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: ColorFieldVariationsSource } } }
}`,...(F=(V=n.parameters)==null?void 0:V.docs)==null?void 0:F.source}}};export{l as Default,n as Variations,qo as __namedExportsOrder,ko as default};
