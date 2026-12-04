import{a7 as u}from"./iframe-C6XcUpek.js";import{F as c}from"./FSSlider-hBh1RDgf.js";import{F as g}from"./FSCol-D0cfG9wp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSBaseField-BGcmCVNx.js";import"./FSSpan-CZVQP_Q4.js";import"./useSlots-q4jxVzfx.js";import"./useColors-B7w7mNm3.js";import"./VSlider-BYfbrb5m.js";import"./VSliderTrack-BupNnJ5E.js";import"./index-CQnHMG20.js";import"./color-tFOZ4N26.js";import"./elevation-DRkgCbs_.js";import"./index-V1uoEC5M.js";import"./rounded-BWTlvFTj.js";import"./VInput-C4uvAjLJ.js";import"./VIcon-CP--Ny1S.js";import"./size-7DzDip6s.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./VLabel-oNnt0eYQ.js";u();const{expect:l,fn:v}=__STORYBOOK_MODULE_TEST__,K={title:"Shared/Components/Slider",component:c,tags:["autodocs"],argTypes:{}},r={args:{args:{value1:0,value2:5,value3:15,value4:50}},render:e=>({components:{FSSlider:c,FSCol:g},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},a={args:{label:"Volume",min:0,max:10,step:1,modelValue:5,"onUpdate:modelValue":v()},play:async({canvas:e,userEvent:t,args:o})=>{await t.click(await e.findByRole("slider")),await t.keyboard("{ArrowRight}"),await l(o["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await l(o["onUpdate:modelValue"]).toHaveBeenCalledWith(6)}},L=["Variations","ChangeEmitsOnce"];var i,n,s;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{a as ChangeEmitsOnce,r as Variations,L as __namedExportsOrder,K as default};
