import{F as a}from"./FSTranslateField-FUVr1OnL.js";import{F as p}from"./FSForm-Cxle5Gb2.js";import{F as m}from"./FSCol-D0cfG9wp.js";import{F as u}from"./FSRow-DTqjarAx.js";import{a as g}from"./rules-Duu8Wflh.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-tp7fHwPj.js";import"./FSFadeOut-Dpe-S69L.js";import"./useBreakpoints-jluQhiiN.js";import"./useColors-B7w7mNm3.js";import"./css-DRrVMwlv.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSText-ByvVNocT.js";import"./useSlots-q4jxVzfx.js";import"./FSSpan-CZVQP_Q4.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSDialog-BidQB0P1.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./transition-CmB_j7Dq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./index-CQnHMG20.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./rounded-BWTlvFTj.js";import"./index-CuNRufVb.js";import"./time-61J5qwcf.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-BqL4_dR3.js";import"./startOfDay-C4pDH4rb.js";const vr={title:"Shared/Components/Input fields/TranslateField",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:r=>({components:{FSTranslateField:a,FSCol:m},props:Object.keys(r),setup(){return{...r}},template:`
    <FSCol>
      <FSTranslateField
        label="Translation"
        v-model="args.value1"
        v-model:translations="args.translations1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateField
        label="Required translation, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
        v-model:translations="args.translations2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateField
        label="Disabled translation, with description"
        description=" description"
        :disabled="true"
        v-model="args.value3"
        v-model:translations="args.translations3"
      />
    </FSCol>`})},t={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:g}},render:r=>({components:{FSForm:p,FSTranslateField:a,FSCol:m,FSRow:u},props:Object.keys(r),setup(){return{...r}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
          v-model="args.translations1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
          v-model="args.translations2"
        />
      </FSCol>
    </FSForm>`})},cr=["Variations","Rules"];var o,l,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      translations1: null,
      value2: "Hello there",
      translations2: [{ languageCode: "fr-FR", label: "Bonjour ici" }],
      value3: "General Kenobi",
      translations3: []
    }
  },
  render: (args) => ({
    components: { FSTranslateField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTranslateField
        label="Translation"
        v-model="args.value1"
        v-model:translations="args.translations1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateField
        label="Required translation, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
        v-model:translations="args.translations2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTranslateField
        label="Disabled translation, with description"
        description=" description"
        :disabled="true"
        v-model="args.value3"
        v-model:translations="args.translations3"
      />
    </FSCol>\`
  })
}`,...(n=(l=e.parameters)==null?void 0:l.docs)==null?void 0:n.source}}};var s,i,d;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: "",
      translations1: null,
      value2: "",
      translations2: null,
      rules: TextRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSTranslateField, FSCol, FSRow },
    props: Object.keys(args),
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
        <FSTranslateField
          label="Rules: required & min 10 characters"
          :rules="[args.rules.required(), args.rules.min(10)]"
          :required="true"
          v-model="args.value1"
          v-model="args.translations1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTranslateField
          label="Rules: max 10 characters"
          :rules="[args.rules.max(10)]"
          :required="true"
          v-model="args.value2"
          v-model="args.translations2"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(d=(i=t.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};export{t as Rules,e as Variations,cr as __namedExportsOrder,vr as default};
