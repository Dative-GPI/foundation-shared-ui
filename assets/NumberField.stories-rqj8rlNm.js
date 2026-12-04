import i from"./FSNumberField-DJOlcFaK.js";import{F as p}from"./FSForm-BW20bAAP.js";import{F as u}from"./FSCol-DsQBcOF1.js";import{F as g}from"./FSRow-DXg4tkDj.js";import{N as b}from"./rules-D0fAihRB.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./useColors-DoMEMiiA.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./FSIcon-VHWSg40z.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./anchor-BH1qGRT6.js";import"./rounded-FgSGa9rN.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B9PItuzT.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B8NMjeEA.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CSG9dFK0.js";import"./startOfDay-C4pDH4rb.js";const de={title:"Shared/Components/Input fields/NumberField",component:i,tags:["autodocs"],argTypes:{}},e={args:{args:{value1:0,value2:500,value3:1500}},render:(t,{argTypes:o})=>({components:{FSNumberField:i,FSCol:u},props:Object.keys(o),setup(){return{...t}},template:`
    <FSCol>
      <FSNumberField
        label="Number"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSNumberField
        label="Required number, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSNumberField
        label="Disabled number, with description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},r={args:{args:{valid:!1,value1:0,value2:500,value3:1500,rules:b}},render:(t,{argTypes:o})=>({components:{FSForm:p,FSNumberField:i,FSCol:u,FSRow:g},props:Object.keys(o),setup(){return{...t}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: required & min 10"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: max 10"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: required & min 10 & integer"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.integer()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},ae=["Variations","Rules"];var l,s,d;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    args: {
      value1: 0,
      value2: 500,
      value3: 1500,
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSNumberField, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSNumberField
        label="Number"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSNumberField
        label="Required number, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSNumberField
        label="Disabled number, with description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(d=(s=e.parameters)==null?void 0:s.docs)==null?void 0:d.source}}};var a,m,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: 0,
      value2: 500,
      value3: 1500,
      rules: NumberRules
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSForm, FSNumberField, FSCol, FSRow },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: required & min 10"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: max 10"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSNumberField
          label="Rules: required & min 10 & integer"
          :rules="[args.rules.required(), args.rules.min(10), args.rules.integer()]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(n=(m=r.parameters)==null?void 0:m.docs)==null?void 0:n.source}}};export{r as Rules,e as Variations,ae as __namedExportsOrder,de as default};
