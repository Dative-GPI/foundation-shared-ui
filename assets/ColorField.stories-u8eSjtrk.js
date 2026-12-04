import{F as l}from"./FSColorField-DGs0pPx0.js";import{F as a}from"./FSCol-dFQJg_tX.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useSlots-PshumQhB.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useColors-DQuKylj3.js";import"./FSCard-DghSOp7A.js";import"./FSRouterLink-5eAAfS-F.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./FSText-D9E-gXV9.js";import"./FSMenu-DR4Wg9gt.js";import"./VMenu-sZm-xXtX.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./VBtn-BlajxceP.js";import"./border-C5_7ChDw.js";import"./density-BO_3Fu6Z.js";import"./elevation-C_ATaTfY.js";import"./rounded-BmqS52hG.js";import"./variant-DrXXqKVK.js";import"./group-DY1Hs-_W.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./position-ucbMbeRD.js";import"./index-DQw4OJGR.js";import"./VSlider-A7Vsm9VJ.js";import"./VSliderTrack-BFS8aKcd.js";import"./index-Bvdor4wQ.js";import"./VInput-DT7spkfJ.js";import"./VLabel-BPHFbvxB.js";const ro={title:"Shared/Components/Input fields/ColorField",component:l,tags:["autodocs"],argTypes:{}},o={args:{args:{value1:"something",opacity1:1,value2:"#00FF12",opacity2:.2,value3:"primary",opacity3:1,value4:"primary",opacity4:.5}},render:r=>({components:{FSColorField:l,FSCol:a},props:Object.keys(r),setup(){return{...r}},template:`
    <FSCol>
      <FSColorField
        label="Color"
        :allowOpacity="false"
        v-model="args.value1"
        v-model:opacityValue="args.opacity1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        label="Required color, with description"
        description="Description for this field"
        :required="true"
        maxWidth="300px"
        v-model="args.value2"
        v-model:opacityValue="args.opacity2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        :hideHeader="true"
        :onlyBaseColors="false"      
        v-model="args.value3"
        v-model:opacityValue="args.opacity3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        label="Base color picker"
        :disabled="true"
        :onlyBaseColors="false"     
        description="Description for this field"
        v-model="args.value4"
        v-model:opacityValue="args.opacity4"
      />
    </FSCol>`})},to=["Variations"];var t,e,i;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      value1: "something",
      opacity1: 1,
      value2: "#00FF12",
      opacity2: 0.2,
      value3: "primary",
      opacity3: 1,
      value4: "primary",
      opacity4: 0.5
    }
  },
  render: (args) => ({
    components: { FSColorField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSColorField
        label="Color"
        :allowOpacity="false"
        v-model="args.value1"
        v-model:opacityValue="args.opacity1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        label="Required color, with description"
        description="Description for this field"
        :required="true"
        maxWidth="300px"
        v-model="args.value2"
        v-model:opacityValue="args.opacity2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        :hideHeader="true"
        :onlyBaseColors="false"      
        v-model="args.value3"
        v-model:opacityValue="args.opacity3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSColorField
        label="Base color picker"
        :disabled="true"
        :onlyBaseColors="false"     
        description="Description for this field"
        v-model="args.value4"
        v-model:opacityValue="args.opacity4"
      />
    </FSCol>\`
  })
}`,...(i=(e=o.parameters)==null?void 0:e.docs)==null?void 0:i.source}}};export{o as Variations,to as __namedExportsOrder,ro as default};
