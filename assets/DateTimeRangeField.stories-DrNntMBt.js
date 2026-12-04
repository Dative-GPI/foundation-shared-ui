import{F as o}from"./FSDateTimeRangeField-hpdz38QI.js";import{F as u}from"./FSButton-4CHE5SBg.js";import{F as g}from"./FSForm-DG8pz-TT.js";import{F as d}from"./FSCol-dFQJg_tX.js";import{F as p}from"./FSRow-DEtD5hfe.js";import{D as c}from"./rules-BjjDx6b4.js";import{a6 as F}from"./iframe-BaLUPea1.js";import"./FSDialogSubmit-BtWQVQnB.js";import"./FSFadeOut-CmsJ6mTA.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./FSDialog-ryBx4XMO.js";import"./FSCard-DghSOp7A.js";import"./FSRouterLink-5eAAfS-F.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./FSText-D9E-gXV9.js";import"./useSlots-PshumQhB.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSCalendarTwin-B2hcn37R.js";import"./FSSelectField-CfTWLSJ_.js";import"./FSDialogMenu-D0CMFxGE.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VIcon-Cf7iXit6.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./FSTextField-IaYCJNe9.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./rounded-BmqS52hG.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./FSIcon-DaXlGfLM.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./FSRadio-j6SnXYAZ.js";import"./VSelect-BP5XsrlR.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VMenu-sZm-xXtX.js";import"./useDateFormat-flvU9vn1.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CL7okqWB.js";import"./VBtn-BlajxceP.js";import"./position-ucbMbeRD.js";import"./FSClock-Cmol--cn.js";import"./FSSlider-DKpq6Bs_.js";import"./VSlider-A7Vsm9VJ.js";import"./VSliderTrack-BFS8aKcd.js";import"./time-mwo0bXzl.js";import"./times-CqUFey1a.js";import"./preload-helper-Dp1pzeXC.js";const Ue={title:"Shared/Components/Input fields/DateTimeRangeField",component:o,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{setTimeZone:F().setAppTimeZone,value1:null,value2:[17040672e5,17356032e5],value3:[17040672e5,17356032e5]}},render:e=>({components:{FSDateTimeRangeField:o,FSButton:u,FSCol:d,FSRow:p},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSRow>
        <FSButton
          label="Africa/Abidjan"
          @click="args.setTimeZone('Africa/Abidjan')"
        />
        <FSButton
          label="Europe/Paris"
          @click="args.setTimeZone('Europe/Paris')"
        />
        <FSButton
          label="America/Guatemala"
          @click="args.setTimeZone('America/Guatemala')"
        />
        <FSButton
          label="Asia/Kamchatka"
          @click="args.setTimeZone('Asia/Kamchatka')"
        />
      </FSRow>
      <FSDateTimeRangeField
        label="Date & time range, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateTimeRangeField
        label="Required date & time range, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateTimeRangeField
        label="Disabled date & time range, error color, with description"
        description="Disabled description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>`})},t={args:{args:{valid:!1,value1:null,value2:null,value3:null,rules:c}},render:e=>({components:{FSForm:g,FSDateTimeRangeField:o,FSCol:d,FSRow:p},props:Object.keys(e),setup(){return{...e}},template:`
    <FSForm v-model="args.valid">
      <FSCol>
        <FSRow>
          <div class="text-body">
            Form validity: {{ args.valid ?? "false" }}
          </div>
        </FSRow>
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateTimeRangeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateTimeRangeField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateTimeRangeField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>`})},We=["Variations","Rules"];var i,a,l;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    args: {
      setTimeZone: useAppTimeZone().setAppTimeZone,
      value1: null,
      value2: [1704067200000, 1735603200000],
      value3: [1704067200000, 1735603200000]
    }
  },
  render: (args) => ({
    components: { FSDateTimeRangeField, FSButton, FSCol, FSRow },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSRow>
        <FSButton
          label="Africa/Abidjan"
          @click="args.setTimeZone('Africa/Abidjan')"
        />
        <FSButton
          label="Europe/Paris"
          @click="args.setTimeZone('Europe/Paris')"
        />
        <FSButton
          label="America/Guatemala"
          @click="args.setTimeZone('America/Guatemala')"
        />
        <FSButton
          label="Asia/Kamchatka"
          @click="args.setTimeZone('Asia/Kamchatka')"
        />
      </FSRow>
      <FSDateTimeRangeField
        label="Date & time range, primary color"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateTimeRangeField
        label="Required date & time range, warning color, with description"
        description="Description for this field"
        color="warning"
        :required="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSDateTimeRangeField
        label="Disabled date & time range, error color, with description"
        description="Disabled description"
        color="error"
        :disabled="true"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(l=(a=r.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var n,m,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    args: {
      valid: false,
      value1: null,
      value2: null,
      value3: null,
      rules: DateRules
    }
  },
  render: (args) => ({
    components: { FSForm, FSDateTimeRangeField, FSCol, FSRow },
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
        <FSDateTimeRangeField
          label="Rules: required"
          :rules="[args.rules.required()]"
          :required="true"
          v-model="args.value1"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateTimeRangeField
          label="Rules: before 2024-01-31 00:00"
          :rules="[args.rules.max(1706738400000)]"
          :required="true"
          v-model="args.value2"
        />
        <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
        <FSDateTimeRangeField
          label="Rules: required & before 2024-01-31 00:00 & after 2024-01-02 00:00"
          :rules="[args.rules.required(), args.rules.max(1706738400000), args.rules.min(1704146400000)]"
          :required="true"
          v-model="args.value3"
        />
      </FSCol>
    </FSForm>\`
  })
}`,...(s=(m=t.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{t as Rules,r as Variations,We as __namedExportsOrder,Ue as default};
