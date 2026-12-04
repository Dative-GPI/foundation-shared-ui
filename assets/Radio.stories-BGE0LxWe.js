import{F as i}from"./FSRadioGroup-DzE_gftR.js";import{F as l}from"./FSText-D7oq31NB.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRadio-gHQ-ylu4.js";import"./FSIcon-VHWSg40z.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./FSRow-DXg4tkDj.js";import"./useRules-ilGMijOd.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";const P={title:"Shared/Components/Toggles/Radio",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:0,value3:1,options1:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options2:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options3:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}]}},render:(n,{argTypes:a})=>({components:{FSRadioGroup:i,FSText:l},props:Object.keys(a),setup(){return{...n}},template:`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Primary color </FSText>
      <FSRadioGroup :values="args.options1" v-model="args.value1" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Warning color </FSText>
      <FSRadioGroup :values="args.options2" v-model="args.value2" color="warning" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Primary color, disabled </FSText>
      <FSRadioGroup :values="args.options3" v-model="args.value3" :disabled="true" />
    </div>`})},O=["Variations"];var e,t,r;o.parameters={...o.parameters,docs:{...(e=o.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: 0,
      value3: 1,
      options1: [
        { value: 0 },
        { value: 1, label: "Second option" },
        { value: 2, label: "Third option", description: "Description of the third option" }
    ],
      options2: [
        { value: 0 },
        { value: 1, label: "Second option" },
        { value: 2, label: "Third option", description: "Description of the third option" }
      ],
      options3: [
        { value: 0 },
        { value: 1, label: "Second option" },
        { value: 2, label: "Third option", description: "Description of the third option" }
      ]
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSRadioGroup, FSText },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Primary color </FSText>
      <FSRadioGroup :values="args.options1" v-model="args.value1" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Warning color </FSText>
      <FSRadioGroup :values="args.options2" v-model="args.value2" color="warning" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Primary color, disabled </FSText>
      <FSRadioGroup :values="args.options3" v-model="args.value3" :disabled="true" />
    </div>\`
  })
}`,...(r=(t=o.parameters)==null?void 0:t.docs)==null?void 0:r.source}}};export{o as Variations,O as __namedExportsOrder,P as default};
