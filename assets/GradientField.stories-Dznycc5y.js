import{F as p}from"./FSGradientField-CKMajGlE.js";import{F as m}from"./FSCol-dFQJg_tX.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CfTWLSJ_.js";import"./FSDialogMenu-D0CMFxGE.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./useColors-DQuKylj3.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSText-D9E-gXV9.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./FSBaseField-B3auIiMI.js";import"./FSTextField-IaYCJNe9.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./rounded-BmqS52hG.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./FSColorField-DGs0pPx0.js";import"./FSMenu-DR4Wg9gt.js";import"./VBtn-BlajxceP.js";import"./position-ucbMbeRD.js";import"./VSlider-A7Vsm9VJ.js";import"./VSliderTrack-BFS8aKcd.js";const Ar={title:"Shared/Components/Input fields/GradientField",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:["#008FFF","#FFFF00"],value2:["primary","success"],value3:["#FFF000","#FF0000"],value4:["#FF0000","#8FA0F0","#8FA000"]}},render:t=>({components:{FSGradientField:p,FSCol:m},props:Object.keys(t),setup(){return{...t}},template:`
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
