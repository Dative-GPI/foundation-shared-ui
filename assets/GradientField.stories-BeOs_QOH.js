import{F as p}from"./FSGradientField-CjS4i7ZH.js";import{F as m}from"./FSCol-CBBt1YBe.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-B3gvBWP1.js";import"./FSDialogMenu-u4kPDm1W.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./anchor-CyDNMOHR.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./transition-D10ufFqv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSButton-CLru_L5p.js";import"./FSText-D0dKs_t9.js";import"./useSlots-CjW_5Cz9.js";import"./FSSpan-Cp8O4g9-.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DzDDalKl.js";import"./index-gJ20pEED.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./FSBaseField-CStME5XA.js";import"./FSTextField-D3vmmlPh.js";import"./useRules-CGVwkWbl.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./VLabel-DAzXnBvd.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./rounded-Cvb6P2KU.js";import"./index-XlQsFLJ6.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./index-2ij-qyu-.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./FSColorField-BqmnIYkh.js";import"./FSMenu-CJeGlHP2.js";import"./VBtn-BBHEeRNm.js";import"./position-CssFoGFK.js";import"./VSlider-DQpkWyr6.js";import"./VSliderTrack-LWSSv53l.js";const Ar={title:"Shared/Components/Input fields/GradientField",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:["#008FFF","#FFFF00"],value2:["primary","success"],value3:["#FFF000","#FF0000"],value4:["#FF0000","#8FA0F0","#8FA000"]}},render:t=>({components:{FSGradientField:p,FSCol:m},props:Object.keys(t),setup(){return{...t}},template:`
    <FSCol>
      <FSGradientField
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value2"
        label="Required gradient"
        description="Description for this field"
        :required="true"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value3"
        label="Base gradient disabled"
        :disabled="true"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value4"
        :colorCount="3"
        label="Gradient"
      />
    </FSCol>`})},Or=["Variations"];var i,o,e;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      value1: ["#008FFF", "#FFFF00"],
      value2: ["primary", "success"],
      value3: ["#FFF000", "#FF0000"],
      value4: ["#FF0000", "#8FA0F0", "#8FA000"],
    }
  },
  render: (args) => ({
    components: { FSGradientField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSGradientField
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value2"
        label="Required gradient"
        description="Description for this field"
        :required="true"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value3"
        label="Base gradient disabled"
        :disabled="true"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey; margin: 18px;" />
      <FSGradientField
        v-model="args.value4"
        :colorCount="3"
        label="Gradient"
      />
    </FSCol>\`
  })
}`,...(e=(o=r.parameters)==null?void 0:o.docs)==null?void 0:e.source}}};export{r as Variations,Or as __namedExportsOrder,Ar as default};
