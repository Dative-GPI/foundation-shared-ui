import{a7 as u}from"./iframe-BaLUPea1.js";import{F as c}from"./FSSlider-DKpq6Bs_.js";import{F as g}from"./FSCol-dFQJg_tX.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./useColors-DQuKylj3.js";import"./attrs-MHE5gvkP.js";import"./VSlider-A7Vsm9VJ.js";import"./VSliderTrack-BFS8aKcd.js";import"./index-Bvdor4wQ.js";import"./color-Dswuju6C.js";import"./elevation-C_ATaTfY.js";import"./index-DQw4OJGR.js";import"./rounded-BmqS52hG.js";import"./VInput-DT7spkfJ.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./transition-BGx4dyRK.js";import"./density-BO_3Fu6Z.js";import"./VLabel-BPHFbvxB.js";u();const{expect:l,fn:v}=__STORYBOOK_MODULE_TEST__,L={title:"Shared/Components/Slider",component:c,tags:["autodocs"],argTypes:{}},r={args:{args:{value1:0,value2:5,value3:15,value4:50}},render:e=>({components:{FSSlider:c,FSCol:g},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},a={args:{label:"Volume",min:0,max:10,step:1,modelValue:5,"onUpdate:modelValue":v()},play:async({canvas:e,userEvent:t,args:o})=>{await t.click(await e.findByRole("slider")),await t.keyboard("{ArrowRight}"),await l(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await l(o["onUpdate:modelValue"]).toHaveBeenCalledWith(6)}},M=["Variations","ChangeEmitsOnce"];var i,n,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      value1: 0,
      value2: 5,
      value3: 15,
      value4: 50
    }
  },
  render: (args) => ({
    components: { FSSlider, FSCol },
    props: Object.keys(args),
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
}`,...(s=(n=r.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var d,m,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Volume",
    min: 0,
    max: 10,
    step: 1,
    modelValue: 5,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(await canvas.findByRole("slider"));
    await userEvent.keyboard("{ArrowRight}");
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(6);
  }
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{a as ChangeEmitsOnce,r as Variations,M as __namedExportsOrder,L as default};
