import{F as i}from"./FSCheckbox-xRO4DLnd.js";import{F as a}from"./FSText-D9E-gXV9.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DaXlGfLM.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./FSRow-DEtD5hfe.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./transition-BGx4dyRK.js";const j={title:"Shared/Components/Toggles/Checkbox",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{value1:!1,value2:!1,value3:!1,value4:!0,value5:!1,value6:!1}},render:o=>({components:{FSCheckbox:i,FSText:a},props:Object.keys(o),setup(){return{...o}},template:`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Primary color </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox v-model="args.value1" />
        <FSCheckbox v-model="args.value2" label="Second checkbox" />
        <FSCheckbox v-model="args.value3" label="Third checkbox"  description="Description of the third checkbox" />
      </div>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Error color </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox v-model="args.value4" color="error" />
        <FSCheckbox v-model="args.value5" color="error" label="Second checkbox" />
        <FSCheckbox v-model="args.value6" color="error" label="Third checkbox"  description="Description of the third checkbox" />
      </div>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Primary color, disabled </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox :modelValue="false" :disabled="true" />
        <FSCheckbox :modelValue="true" :disabled="true" label="Second checkbox (disabled)" />
        <FSCheckbox :modelValue="false" :disabled="true" label="Third checkbox (disabled)" description="Description of the third checkbox" />
      </div>
    </div>`})},_=["Variations"];var r,l,t;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    args: {
      value1: false,
      value2: false,
      value3: false,
      value4: true,
      value5: false,
      value6: false
    }
  },
  render: (args) => ({
    components: { FSCheckbox, FSText },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 30px;">
      <FSText> Primary color </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox v-model="args.value1" />
        <FSCheckbox v-model="args.value2" label="Second checkbox" />
        <FSCheckbox v-model="args.value3" label="Third checkbox"  description="Description of the third checkbox" />
      </div>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Error color </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox v-model="args.value4" color="error" />
        <FSCheckbox v-model="args.value5" color="error" label="Second checkbox" />
        <FSCheckbox v-model="args.value6" color="error" label="Third checkbox"  description="Description of the third checkbox" />
      </div>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSText> Primary color, disabled </FSText>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <FSCheckbox :modelValue="false" :disabled="true" />
        <FSCheckbox :modelValue="true" :disabled="true" label="Second checkbox (disabled)" />
        <FSCheckbox :modelValue="false" :disabled="true" label="Third checkbox (disabled)" description="Description of the third checkbox" />
      </div>
    </div>\`
  })
}`,...(t=(l=e.parameters)==null?void 0:l.docs)==null?void 0:t.source}}};export{e as Variations,_ as __namedExportsOrder,j as default};
