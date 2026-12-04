import{r as o}from"./iframe-BA4YvDXV.js";import{a as h,b as y}from"./properties-Qw-O9fbT.js";import{F as x}from"./FSSlider-DByv3r1o.js";import{F as r}from"./FSClock-idJOhp8I.js";import{F as w}from"./FSCol-BkhUY45U.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./useColors-Qw2_e5NM.js";import"./VSlider-BMXhtRuu.js";import"./VSliderTrack-UHn_FE-o.js";import"./index-TAvX5UWw.js";import"./color-CtvvVvxy.js";import"./elevation-BazApoNK.js";import"./index-BDQp_OpT.js";import"./rounded-D1GhDbXm.js";import"./VInput-AALbDZC4.js";import"./VIcon-DI4mIUoj.js";import"./size-ChtvE9TN.js";import"./transition-9__N8JpF.js";import"./density-DK8SSnBf.js";import"./VLabel-zolNNKkz.js";import"./useDateFormat-CijxMPA1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./intersectionObserver-DXqyntog.js";import"./anchor-CMOPXtNZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";const ce={title:"Shared/Components/Clock",component:r,tags:["autodocs"],argTypes:{...y([x],r),...h(r)}},t={args:{modelValue:36e5,slider:!0},render:e=>({components:{FSClock:r},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},n={args:{modelValue:54e5,slider:!1},render:e=>({components:{FSClock:r},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},l={args:{modelValue:72e5,slider:!0,disabled:!0},render:e=>({components:{FSClock:r},setup(){return{args:e}},template:`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    `})},a={args:{modelValue:0},render:e=>({components:{FSClock:r,FSCol:w},setup(){const b=o(0),k=o(36e5),f=o(459e5),V=o(72e5);return{args:e,value1:b,value2:k,value3:f,value4:V}},template:`
      <FSCol gap="20px">
        <FSClock
          v-model="value1"
          :slider="true"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value2"
          :slider="true"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value3"
          :slider="false"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value4"
          :disabled="true"
          :slider="true"
        />
      </FSCol>
    `})},ge=["Default","WithoutSlider","Disabled","Variations"];var s,d,m;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    modelValue: 3600000,
    slider: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(m=(d=t.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var i,p,u;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    modelValue: 5400000,
    slider: false
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(u=(p=n.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var c,g,v;l.parameters={...l.parameters,docs:{...(c=l.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    modelValue: 7200000,
    slider: true,
    disabled: true
  },
  render: (args) => ({
    components: { FSClock },
    setup() {
      return { args };
    },
    template: \`
      <FSClock
        v-bind="args"
        v-model="args.modelValue"
      />
    \`
  }),
}`,...(v=(g=l.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var S,F,C;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    modelValue: 0
  },
  render: (args) => ({
    components: { FSClock, FSCol },
    setup() {
      const value1 = ref(0);
      const value2 = ref(3600000);
      const value3 = ref(45900000);
      const value4 = ref(7200000);
      return { args, value1, value2, value3, value4 };
    },
    template: \`
      <FSCol gap="20px">
        <FSClock
          v-model="value1"
          :slider="true"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value2"
          :slider="true"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value3"
          :slider="false"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSClock
          v-model="value4"
          :disabled="true"
          :slider="true"
        />
      </FSCol>
    \`
  }),
}`,...(C=(F=a.parameters)==null?void 0:F.docs)==null?void 0:C.source}}};export{t as Default,l as Disabled,a as Variations,n as WithoutSlider,ge as __namedExportsOrder,ce as default};
