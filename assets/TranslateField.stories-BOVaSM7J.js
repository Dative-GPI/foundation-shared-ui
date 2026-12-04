import{F as o}from"./FSTranslateField-C4Cic7bp.js";import{F as u}from"./FSForm-BJsscwr4.js";import{F as p}from"./FSCol-BisTvxip.js";import{F as g}from"./FSRow-BXtkxrak.js";import{a as F}from"./rules-4V9-SyZH.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogSubmit-D4ebJF9W.js";import"./FSFadeOut-C3ICZZWc.js";import"./useBreakpoints-CjVfPaIT.js";import"./useColors-DMslDC7c.js";import"./css-BndYlxap.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./FSDialog-DrJiPguq.js";import"./VDialog-DbGyFCi4.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./index-7Dv9tkVR.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./rounded-DRXG9ws9.js";import"./index-D-xfs-_K.js";import"./time-DGc2y0A7.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-BvjdjJ-Q.js";import"./startOfDay-C4pDH4rb.js";const cr={title:"Shared/Components/Input fields/TranslateField",component:o,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,translations1:null,value2:"Hello there",translations2:[{languageCode:"fr-FR",label:"Bonjour ici"}],value3:"General Kenobi",translations3:[]}},render:(t,{argTypes:a})=>({components:{FSTranslateField:o,FSCol:p},props:Object.keys(a),setup(){return{...t}},template:`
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
    </FSCol>`})},e={args:{args:{valid:!1,value1:"",translations1:null,value2:"",translations2:null,rules:F}},render:(t,{argTypes:a})=>({components:{FSForm:u,FSTranslateField:o,FSCol:p,FSRow:g},props:Object.keys(a),setup(){return{...t}},template:`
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
    </FSForm>`})},br=["Variations","Rules"];var l,n,s;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSTranslateField, FSCol },
    props: Object.keys(argTypes),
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
}`,...(s=(n=r.parameters)==null?void 0:n.docs)==null?void 0:s.source}}};var i,d,m;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSForm, FSTranslateField, FSCol, FSRow },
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
}`,...(m=(d=e.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};export{e as Rules,r as Variations,br as __namedExportsOrder,cr as default};
