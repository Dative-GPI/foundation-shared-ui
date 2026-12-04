import{a7 as u}from"./iframe-DlyuLlRf.js";import{F as c}from"./FSSlider-BAjtxh2t.js";import{F as g}from"./FSCol-CyS6Xbs4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Bf0_rEGm.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./useSlots-BcMWqHgk.js";import"./useColors-DM2uc4hv.js";import"./attrs-MHE5gvkP.js";import"./VSlider-f_VtLWaY.js";import"./VSliderTrack-CSdHfajR.js";import"./index-USpEXbTj.js";import"./color-Cc7hPuSA.js";import"./elevation-JLz0Qlkt.js";import"./index-udpLoWau.js";import"./rounded-D8D6MXVY.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./VLabel-CHLyZ6U8.js";u();const{expect:l,fn:v}=__STORYBOOK_MODULE_TEST__,L={title:"Shared/Components/Slider",component:c,tags:["autodocs"],argTypes:{}},r={args:{args:{value1:0,value2:5,value3:15,value4:50}},render:e=>({components:{FSSlider:c,FSCol:g},props:Object.keys(e),setup(){return{...e}},template:`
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
