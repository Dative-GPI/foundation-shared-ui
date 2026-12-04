import{F as n}from"./FSRadioGroup-DW6udKEk.js";import{F as a}from"./FSText-BA6K_Ux5.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRadio-M98W3yTN.js";import"./FSIcon-CkifHRCh.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./FSCol-CyS6Xbs4.js";import"./FSRow-Bf0_rEGm.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VSelectionControl-D97FYtT4.js";import"./density-CYCKSToe.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";const P={title:"Shared/Components/Toggles/Radio",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:0,value3:1,options1:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options2:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options3:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}]}},render:e=>({components:{FSRadioGroup:n,FSText:a},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Primary color </FSText>
      <FSRadioGroup :values="args.options1" v-model="args.value1" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Warning color </FSText>
      <FSRadioGroup :values="args.options2" v-model="args.value2" color="warning" />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Primary color, disabled </FSText>
      <FSRadioGroup :values="args.options3" v-model="args.value3" :disabled="true" />
    </div>`})},O=["Variations"];var t,i,r;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
  render: (args) => ({
    components: { FSRadioGroup, FSText },
    props: Object.keys(args),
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
}`,...(r=(i=o.parameters)==null?void 0:i.docs)==null?void 0:r.source}}};export{o as Variations,O as __namedExportsOrder,P as default};
