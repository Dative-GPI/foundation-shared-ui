import{F as p}from"./FSGradientField-ewma5F_g.js";import{F as m}from"./FSCol-CbFaK-Y1.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./FSBaseField-DTaVVJzy.js";import"./FSTextField-CFF1H_s6.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./rounded-Da_MCWre.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./FSColorField-CxL4-BZM.js";import"./FSMenu-B862qL2H.js";import"./VBtn-lhwc0ATv.js";import"./position-0YWoewom.js";import"./VSlider-dEHjZ_vU.js";import"./VSliderTrack-16fVHYlA.js";const Ar={title:"Shared/Components/Input fields/GradientField",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:["#008FFF","#FFFF00"],value2:["primary","success"],value3:["#FFF000","#FF0000"],value4:["#FF0000","#8FA0F0","#8FA000"]}},render:t=>({components:{FSGradientField:p,FSCol:m},props:Object.keys(t),setup(){return{...t}},template:`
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
