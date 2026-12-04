import{F as l}from"./FSSelectField-CznRtfGL.js";import{F as u}from"./FSForm-8dKsJ5yc.js";import{F as p}from"./FSCol-Xbj7V-5e.js";import{F as g}from"./FSRow-BXvpFw5b.js";import{S as c}from"./rules-CxxbxMpd.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-DKbIWEV3.js";import"./FSCard-C4Y7iaLs.js";import"./FSRouterLink-CJmS8FXl.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./transition-9tt8Ko_E.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./useSlots-DAYNJ7Da.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./VInput-B-gvObcH.js";import"./density-DjRrwrpK.js";import"./FSBaseField-CicpQd_5.js";import"./FSTextField-ucnxP3l7.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./rounded-CS5t-qw8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./time-0W_jLT-5.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-TEzOQ1Eo.js";import"./startOfDay-C4pDH4rb.js";const Ve={title:"Shared/Components/Input fields/SelectField",component:l,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{items:Array.from(Array(5).keys()).map(e=>({id:e.toString(),label:`Option ${e+1}`})),value1:null,value2:null,value3:["0","1","2"],value4:"2",value5:"2"}},render:(e,{argTypes:i})=>({components:{FSSelectField:l,FSCol:p},props:Object.keys(i),setup(){return{...e}},template:`
    <FSCol>
      <FSSelectField
        label="Select"
        :items="args.items"
        v-model="args.value1"
      />
      <FSSelectField
        label="Select with suffix"
        suffix="Hello there"
        :items="args.items"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Multiple select"
        :items="args.items"
        :multiple="true"
        :maxWidth="200"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Required select, with description"
        description="Description for this field"
        :required="true"
        :items="args.items"
        v-model="args.value4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Disabled select, with description"
        description="description"
        :disabled="true"
        :items="args.items"
        v-model="args.value5"
      />
    </FSCol>`})},r={args:{args:{valid:!1,items:Array.from(Array(5).keys()).map(e=>({id:e.toString(),label:`Option ${e+1}`})),value1:null,value2:null,value3:null,rules:c}},render:(e,{argTypes:i})=>({components:{FSForm:u,FSSelectField:l,FSCol:p,FSRow:g},props:Object.keys(i),setup(){return{...e}},template:`
    <FSForm v-model="args.valid" variant="standard">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSSelectField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :items="args.items"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSSelectField
          label="Rules: min 2 options"
          :rules="[args.rules.min(2)]"
          :items="args.items"
          :multiple="true"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSSelectField
          label="Rules: required & min 2 options & max 3 options"
          :rules="[args.rules.required(), args.rules.min(2), args.rules.max(3)]"
          :items="args.items"
          :multiple="true"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},We=["Variations","Rules"];var o,s,m;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      items: Array.from(Array(5).keys()).map(i => ({
        id: i.toString(),
        label: \`Option \${i + 1}\`
      })),
      value1: null,
      value2: null,
      value3: ["0", "1", "2"],
      value4: "2",
      value5: "2"
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSSelectField, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSSelectField
        label="Select"
        :items="args.items"
        v-model="args.value1"
      />
      <FSSelectField
        label="Select with suffix"
        suffix="Hello there"
        :items="args.items"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Multiple select"
        :items="args.items"
        :multiple="true"
        :maxWidth="200"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Required select, with description"
        description="Description for this field"
        :required="true"
        :items="args.items"
        v-model="args.value4"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSSelectField
        label="Disabled select, with description"
        description="description"
        :disabled="true"
        :items="args.items"
        v-model="args.value5"
      />
    </FSCol>\`
  })
}`,...(m=(s=t.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var a,n,d;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      items: Array.from(Array(5).keys()).map(i => ({
        id: i.toString(),
        label: \`Option \${i + 1}\`
      })),
      value1: null,
      value2: null,
      value3: null,
      rules: SelectRules
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSForm, FSSelectField, FSCol, FSRow },
    props: Object.keys(argTypes),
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
        <FSSelectField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :items="args.items"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSSelectField
          label="Rules: min 2 options"
          :rules="[args.rules.min(2)]"
          :items="args.items"
          :multiple="true"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSSelectField
          label="Rules: required & min 2 options & max 3 options"
          :rules="[args.rules.required(), args.rules.min(2), args.rules.max(3)]"
          :items="args.items"
          :multiple="true"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(d=(n=r.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};export{r as Rules,t as Variations,We as __namedExportsOrder,Ve as default};
