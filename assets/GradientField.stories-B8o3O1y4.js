import{F as p}from"./FSGradientField-SRcHBV2Z.js";import{F as m}from"./FSCol-BbYZQNrG.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSelectField-BkyIQlbF.js";import"./FSDialogMenu-AqlJfOA0.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./FSButton-DWPN6ylZ.js";import"./FSText-BQXKAHto.js";import"./useSlots-BbVg3zx4.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DAUkZ3eS.js";import"./index-DjGoTPr7.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./VInput-CqaP9v1g.js";import"./density-D6dIbi6y.js";import"./FSBaseField-ChbcRiMv.js";import"./FSTextField-Nd_tPNVP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./VLabel-De0wznIc.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./rounded-ClCisKvx.js";import"./index-C-jEX435.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./FSColorField-DsJtoBU9.js";import"./FSMenu-CGkEZsSB.js";import"./VBtn-CgxPacH6.js";import"./position-BAtZm6P0.js";import"./VSlider-DlDx4Jdm.js";import"./VSliderTrack-Ml7QE_-E.js";const Ar={title:"Shared/Components/Input fields/GradientField",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:["#008FFF","#FFFF00"],value2:["primary","success"],value3:["#FFF000","#FF0000"],value4:["#FF0000","#8FA0F0","#8FA000"]}},render:t=>({components:{FSGradientField:p,FSCol:m},props:Object.keys(t),setup(){return{...t}},template:`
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
