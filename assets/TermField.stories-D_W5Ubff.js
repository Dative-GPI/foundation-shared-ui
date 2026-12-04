import{W as A,a6 as b,r as h,c as r}from"./iframe-BA4YvDXV.js";import{a as C}from"./properties-Qw-O9fbT.js";import{F as w}from"./FSCol-BkhUY45U.js";import{F as Z}from"./FSText-vlW3Hdvx.js";import{F as R}from"./FSDivider-D_06xIXj.js";import{F as m}from"./FSTermField-D75s2Vwi.js";import U from"./FSTextField-DLxNFMCw.js";import{F as V}from"./FSAutocompleteTimeZone-DhQBa50i.js";import{u as L}from"./useDateExpression-BwEez_wE.js";import{u as y}from"./useDateFormat-CijxMPA1.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./useColors-Qw2_e5NM.js";import"./useSlots-DGj2SLml.js";import"./FSRow-CXpG3h5N.js";import"./FSSelectField-jlKV7iw_.js";import"./FSDialogMenu-Coa6YlMq.js";import"./FSCard-6ZmDQv0w.js";import"./FSRouterLink-CSHEO-RV.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./VSlideGroup-B0fOBuHd.js";import"./index-TAvX5UWw.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSToggleSet-DQxmv4ti.js";import"./FSWrapGroup-B9P7ZWms.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./FSBaseField-9KDtNB4R.js";import"./FSCheckbox-CUbUlTBh.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./FSRadio-mVKfT0-p.js";import"./VSelect-qHV6nsSn.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./rounded-D1GhDbXm.js";import"./index-Cef_DBAF.js";import"./VList-9fCtfHhM.js";import"./border-CO7FqMSb.js";import"./variant-DI8eInup.js";import"./VImg-BcS9Qjd9.js";import"./VDivider-B0LXxBVY.js";import"./VMenu-aX5G9uH9.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BfEWbg0J.js";import"./FSDialogSubmit-B08BxDhm.js";import"./FSDialog-BH6Zg2Hn.js";import"./FSCalendarTwin-CHgDGy9g.js";import"./VLocaleProvider-fLYctWM0.js";import"./VBtn-BdIopoZY.js";import"./position--Qi8EWXm.js";import"./FSClock-idJOhp8I.js";import"./FSSlider-DByv3r1o.js";import"./VSlider-BMXhtRuu.js";import"./VSliderTrack-UHn_FE-o.js";import"./FSNumberField-BLfayddN.js";import"./FSForm-CtRJcmdj.js";import"./rules-C08CLADI.js";import"./time-1C_CspYN.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./FSAutocompleteField-CY_tekhM.js";import"./FSSearchField-BfwWL2AK.js";import"./filter-CD4OMRSh.js";import"./FSChip-BZUNPY4e.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAutocomplete-BlqdntrD.js";import"./startOfDay-C4pDH4rb.js";const Ze={title:"Shared/Components/Input fields/TermField",component:m,tags:["autodocs"],argTypes:{...C(m),variant:{control:{type:"select"},options:["default","before-after"]}}},a={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:t=>({components:{FSTermField:m},setup(){return{args:t}},template:`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    `})},p={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:t=>({components:{FSCol:w,FSText:Z,FSDivider:R,FSTermField:m,FSTextField:U,FSAutocompleteTimeZone:V},setup(){const e=A({...t}),{setAppTimeZone:x,timeZone:g}=b(),{convert:s}=L(),{epochToLongTimeFormat:d}=y(),i=h({variable:"now - 2d"}),l=r(()=>s(e.startDate,i.value)),c=r(()=>s(e.endDate,i.value)),E=r(()=>d(l.value)),f=r(()=>d(c.value));return{timeZone:g,variables:i,localArgs:e,convertedEndDate:f,convertedEndEpoch:c,convertedStartDate:E,convertedStartEpoch:l,updateEndDate:o=>{var n;e.endDate=o,(n=t["onUpdate:endDate"])==null||n.call(t,o)},setAppTimeZone:x,updateStartDate:o=>{var n;e.startDate=o,(n=t["onUpdate:startDate"])==null||n.call(t,o)}}},template:`
      <FSCol
        gap="20px"
      >
        <FSTermField
          v-bind="localArgs"
          v-model:startDate="localArgs.startDate"
          v-model:endDate="localArgs.endDate"
          @update="localArgs['onUpdate']"
          @update:startDate="updateStartDate"
          @update:endDate="updateEndDate"
        />
        <FSDivider />
        <FSCol gap="24px">
          <FSText
            font="text-h2"
          >
            Outils supplémentaires:
          </FSText>
          <FSCol>
            <FSText
              font="text-h3"
            >
              App time zone:
            </FSText>
            <FSAutocompleteTimeZone
              :modelValue="timeZone"
              @update:modelValue="setAppTimeZone"
            />
          </FSCol>
          <FSCol>
            <FSText
              font="text-h3"
            >
              Evaluation de la date de début et de fin avec useDateExpression:
            </FSText>
            <FSRow>
              <FSText
                font="text-button"
              >
                {{ localArgs.startDate }} :
              </FSText>
              <FSText>{{ convertedStartDate }} ( {{ convertedStartEpoch }} )</FSText>
            </FSRow>
            <FSRow>
              <FSText
                font="text-button"
              >
                {{ localArgs.endDate }} :
              </FSText>
              <FSText>{{ convertedEndDate }} ( {{ convertedEndEpoch }} )</FSText>
            </FSRow>
            <FSText>
              Variables: {{ variables }}
            </FSText>
          <FSCol>
        </FSCol>
      </FSCol>
    `})},Re=["Default","UseDateExpression"];var F,S,u;a.parameters={...a.parameters,docs:{...(F=a.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 1d',
    endDate: 'now',
    variant: 'default',
  },
  render: (args) => ({
    components: {
      FSTermField
    },
    setup() {
      return {
        args
      };
    },
    template: \`
      <FSTermField
        v-bind="args"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
      />
    \`
  }),
}`,...(u=(S=a.parameters)==null?void 0:S.docs)==null?void 0:u.source}}};var D,v,T;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    startDate: 'now - 1d',
    endDate: 'now',
    variant: 'default',
  },
  render: (args) => ({
    components: {
      FSCol,
      FSText,
      FSDivider,
      FSTermField,
      FSTextField,
      FSAutocompleteTimeZone
    },
    setup() {
      
      const localArgs = reactive({
        ...args
      });
      
      const { setAppTimeZone, timeZone } = useAppTimeZone();
      const { convert } = useDateExpression();
      const { epochToLongTimeFormat } = useDateFormat();

      const variables = ref({
        variable: 'now - 2d',
      });

      const convertedStartEpoch = computed(() => convert(localArgs.startDate, variables.value));
      const convertedEndEpoch = computed(() => convert(localArgs.endDate, variables.value));

      const convertedStartDate = computed(() => epochToLongTimeFormat(convertedStartEpoch.value));
      const convertedEndDate = computed(() => epochToLongTimeFormat(convertedEndEpoch.value));

      // Émet les événements d'update vers Storybook
      const updateStartDate = (value: string) => {
        localArgs.startDate = value;
        args['onUpdate:startDate']?.(value);
      };

      const updateEndDate = (value: string) => {
        localArgs.endDate = value;
        args['onUpdate:endDate']?.(value);
      };

      return {
        timeZone,
        variables,
        localArgs,
        convertedEndDate,
        convertedEndEpoch,
        convertedStartDate,
        convertedStartEpoch,
        updateEndDate,
        setAppTimeZone,
        updateStartDate,
      };
    },
    template: \`
      <FSCol
        gap="20px"
      >
        <FSTermField
          v-bind="localArgs"
          v-model:startDate="localArgs.startDate"
          v-model:endDate="localArgs.endDate"
          @update="localArgs['onUpdate']"
          @update:startDate="updateStartDate"
          @update:endDate="updateEndDate"
        />
        <FSDivider />
        <FSCol gap="24px">
          <FSText
            font="text-h2"
          >
            Outils supplémentaires:
          </FSText>
          <FSCol>
            <FSText
              font="text-h3"
            >
              App time zone:
            </FSText>
            <FSAutocompleteTimeZone
              :modelValue="timeZone"
              @update:modelValue="setAppTimeZone"
            />
          </FSCol>
          <FSCol>
            <FSText
              font="text-h3"
            >
              Evaluation de la date de début et de fin avec useDateExpression:
            </FSText>
            <FSRow>
              <FSText
                font="text-button"
              >
                {{ localArgs.startDate }} :
              </FSText>
              <FSText>{{ convertedStartDate }} ( {{ convertedStartEpoch }} )</FSText>
            </FSRow>
            <FSRow>
              <FSText
                font="text-button"
              >
                {{ localArgs.endDate }} :
              </FSText>
              <FSText>{{ convertedEndDate }} ( {{ convertedEndEpoch }} )</FSText>
            </FSRow>
            <FSText>
              Variables: {{ variables }}
            </FSText>
          <FSCol>
        </FSCol>
      </FSCol>
    \`
  }),
}`,...(T=(v=p.parameters)==null?void 0:v.docs)==null?void 0:T.source}}};export{a as Default,p as UseDateExpression,Re as __namedExportsOrder,Ze as default};
