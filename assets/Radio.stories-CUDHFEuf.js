import{F as n}from"./FSRadioGroup-Dp-8m0Uf.js";import{F as a}from"./FSText-D9E-gXV9.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRadio-j6SnXYAZ.js";import"./FSIcon-DaXlGfLM.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./FSRow-DEtD5hfe.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";const P={title:"Shared/Components/Toggles/Radio",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:0,value3:1,options1:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options2:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}],options3:[{value:0},{value:1,label:"Second option"},{value:2,label:"Third option",description:"Description of the third option"}]}},render:e=>({components:{FSRadioGroup:n,FSText:a},props:Object.keys(e),setup(){return{...e}},template:`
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
