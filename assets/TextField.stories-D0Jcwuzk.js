import l from"./FSTextField-DLxNFMCw.js";import{F as m}from"./FSForm-CtRJcmdj.js";import{F as u}from"./FSCol-BkhUY45U.js";import{F as p}from"./FSRow-CXpG3h5N.js";import{a as g}from"./rules-C08CLADI.js";import"./iframe-BA4YvDXV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseField-9KDtNB4R.js";import"./FSSpan-C8ID-C0D.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./useColors-Qw2_e5NM.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./FSIcon-BAj-WuY7.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CijxMPA1.js";import"./startOfDay-C4pDH4rb.js";const ie={title:"Shared/Components/Input fields/TextField",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,value2:null,value3:"Hello there",value4:"General Kenobi"}},render:e=>({components:{FSTextField:l,FSCol:u},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTextField
        label="Text"
        v-model="args.value1"
      />
      <FSTextField
        label="Text with suffix"
        suffix="Hello there"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTextField
        label="Required text, with description"
        description="Description for this field"
        :required="true"
        :maxWidth="null"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTextField
        label="Disabled text, with description"
        description="description"
        :disabled="true"
        v-model="args.value4"
      />
    </FSCol>`})},t={args:{args:{valid:!1,value1:"",value2:"",value3:"",rules:g}},render:e=>({components:{FSForm:m,FSTextField:l,FSCol:u,FSRow:p},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.special(), args.rules.uppercase(), args.rules.lowercase(), args.rules.digit()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},ae=["Variations","Rules"];var o,i,a;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: "Hello there",
      value4: "General Kenobi"
    }
  },
  render: (args) => ({
    components: { FSTextField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTextField
        label="Text"
        v-model="args.value1"
      />
      <FSTextField
        label="Text with suffix"
        suffix="Hello there"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTextField
        label="Required text, with description"
        description="Description for this field"
        :required="true"
        :maxWidth="null"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTextField
        label="Disabled text, with description"
        description="description"
        :disabled="true"
        v-model="args.value4"
      />
    </FSCol>\`
  })
}`,...(a=(i=r.parameters)==null?void 0:i.docs)==null?void 0:a.source}}};var s,n,d;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: "",
      value2: "",
      value3: "",
      rules: TextRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSTextField, FSCol, FSRow },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTextField
          label="Rules: required & min 10 characters & at least one special & at least one uppercase & at least one lowercase & at least one digit"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.special(), args.rules.uppercase(), args.rules.lowercase(), args.rules.digit()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(d=(n=t.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};export{t as Rules,r as Variations,ae as __namedExportsOrder,ie as default};
