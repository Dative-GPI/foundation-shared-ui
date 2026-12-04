import{F as i}from"./FSSlider-TVZ6Ng-I.js";import{F as n}from"./FSCol-DsQBcOF1.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./useColors-DoMEMiiA.js";import"./VSlider-rdjvjGsf.js";import"./VSliderTrack-BW8mjQu6.js";import"./index-BKzF_qPE.js";import"./color-D0naL10Y.js";import"./elevation-ElXkXt10.js";import"./index-CMzvHKHp.js";import"./rounded-FgSGa9rN.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./size-CIMC8sfB.js";import"./transition-D8CuXEPr.js";import"./density-CwoznOpw.js";import"./VLabel-ClZrJ-dm.js";const V={title:"Shared/Components/Slider",component:i,tags:["autodocs"],argTypes:{}},r={args:{args:{value1:0,value2:5,value3:15,value4:50}},render:(l,{argTypes:a})=>({components:{FSSlider:i,FSCol:n},props:Object.keys(a),setup(){return{...l}},template:`
    <FSCol>
      <FSSlider
        label="Slider - dark color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        color="primary"
        label="Slider - min: 0 - max: 10 - step: 1 - primary color"
        :min="0"
        :max="10"
        :step="1"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        color="warning"
        label="Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color"
        description="Description for this field"
        :required="true"
        :showTicks="'always'"
        :min="0"
        :max="25"
        :step="1"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        label="Disabled"
        :disabled="true"
        v-model="args.value4"
      />
    </FSCol>`})},_=["Variations"];var e,o,t;r.parameters={...r.parameters,docs:{...(e=r.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: {
    args: {
      value1: 0,
      value2: 5,
      value3: 15,
      value4: 50
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSSlider, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSSlider
        label="Slider - dark color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        color="primary"
        label="Slider - min: 0 - max: 10 - step: 1 - primary color"
        :min="0"
        :max="10"
        :step="1"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        color="warning"
        label="Required slider - min: 0 - max: 10 - step: 1 - ticks - warning color"
        description="Description for this field"
        :required="true"
        :showTicks="'always'"
        :min="0"
        :max="25"
        :step="1"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSlider
        label="Disabled"
        :disabled="true"
        v-model="args.value4"
      />
    </FSCol>\`
  })
}`,...(t=(o=r.parameters)==null?void 0:o.docs)==null?void 0:t.source}}};export{r as Variations,_ as __namedExportsOrder,V as default};
