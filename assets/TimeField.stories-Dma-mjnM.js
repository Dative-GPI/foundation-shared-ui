import i from"./FSTimeField-UEX_pzEm.js";import{F as p}from"./FSForm-Bb3Mul8W.js";import{F as a}from"./FSCol-B4lut_Yk.js";import{F as u}from"./FSRow-Ccnaq1UN.js";import{b as F}from"./rules-CJh0hIj2.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSNumberField-7BX5Fk22.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./FSSpan-C9ZQ8dZv.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./useColors-aktergZq.js";import"./FSButton-CtM9feb2.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./FSIcon-CR-ALsl0.js";import"./css-Bz4_iJT-.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./FSSelectField-F6QFEtYi.js";import"./FSDialogMenu-DTBUaer_.js";import"./VDialog-DtImvBTD.js";import"./VOverlay-Cnb4h0O1.js";import"./lazy-DWM--laN.js";import"./router-_AjY-pdN.js";import"./scopeId-Daeg8USE.js";import"./dialog-transition-DayDqd7v.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./VSlideGroup-BCMsx4se.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSToggleSet-CmbH95c0.js";import"./FSWrapGroup-BxqswMh2.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSLoader-ofnKdx29.js";import"./elevation-B7lIuU2x.js";import"./FSRadio-Bt4hkpco.js";import"./VSelect-D0yZjIPx.js";import"./VList-vGoe1JmS.js";import"./border-blijoKr6.js";import"./variant-Bl43epWL.js";import"./VImg-DHf39lJ6.js";import"./VDivider-BeWeXihX.js";import"./VMenu-CxaS74po.js";import"./time-CewNuAye.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./useDateFormat-CYd3a6J5.js";import"./startOfDay-C4pDH4rb.js";const Ie={title:"Shared/Components/Input fields/TimeField",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,value2:3600,value3:691200}},render:e=>({components:{FSTimeField:i,FSCol:a},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <div style="color: red" class="text-h2">DEPRECATED : use FSTimeStepField instead</div>
      <FSTimeField
        label="Time"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeField
        label="Required time, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeField
        label="Disabled time, with description"
        description="description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},t={args:{args:{valid:!1,value1:null,value2:3660,value3:null,rules:F}},render:e=>({components:{FSForm:p,FSTimeField:i,FSCol:a,FSRow:u},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTimeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTimeField
          label="Rules: max 120 seconds"
          :rules="[args.rules.max(120)]"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTimeField
          label="Rules: required & max 7200 seconds & min 3600 seconds"
          :rules="[args.rules.required(), args.rules.max(7200), args.rules.min(3600)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},ze=["Variations","Rules"];var o,l,s;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: 3600,
      value3: 691200,
    }
  },
  render: (args) => ({
    components: { FSTimeField, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <div style="color: red" class="text-h2">DEPRECATED : use FSTimeStepField instead</div>
      <FSTimeField
        label="Time"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeField
        label="Required time, with description"
        description="Description for this field"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTimeField
        label="Disabled time, with description"
        description="description"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(s=(l=r.parameters)==null?void 0:l.docs)==null?void 0:s.source}}};var m,d,n;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: null,
      value2: 3660,
      value3: null,
      rules: TimeRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSTimeField, FSCol, FSRow },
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
        <FSTimeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTimeField
          label="Rules: max 120 seconds"
          :rules="[args.rules.max(120)]"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSTimeField
          label="Rules: required & max 7200 seconds & min 3600 seconds"
          :rules="[args.rules.required(), args.rules.max(7200), args.rules.min(3600)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(n=(d=t.parameters)==null?void 0:d.docs)==null?void 0:n.source}}};export{t as Rules,r as Variations,ze as __namedExportsOrder,Ie as default};
