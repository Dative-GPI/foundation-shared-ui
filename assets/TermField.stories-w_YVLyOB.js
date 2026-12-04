import{W as A,a5 as b,r as h,c as r}from"./iframe-BA_5j3Yx.js";import{a as C}from"./properties-Qw-O9fbT.js";import{F as w}from"./FSCol-DsQBcOF1.js";import{F as Z}from"./FSText-D7oq31NB.js";import{F as R}from"./FSDivider-zNZ3vUEy.js";import{F as m}from"./FSTermField-BDGKExs_.js";import U from"./FSTextField-CfNRjohq.js";import{F as V}from"./FSAutocompleteTimeZone-BWDR7GOU.js";import{u as L}from"./useDateExpression-Br8dPthW.js";import{u as y}from"./useDateFormat-CSG9dFK0.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useColors-DoMEMiiA.js";import"./useSlots-198ZAz2t.js";import"./FSRow-DXg4tkDj.js";import"./FSSelectField-DrCtlwnq.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./FSCard-lj7OQw6v.js";import"./FSRouterLink-BYy7ekAH.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./VSlideGroup-BLW3G-H1.js";import"./index-BKzF_qPE.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSToggleSet-CrmvYCAB.js";import"./FSWrapGroup-VVMRxZQ6.js";import"./VInput-PIBurckS.js";import"./density-CwoznOpw.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSCheckbox-f3s3G2KI.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./FSRadio-gHQ-ylu4.js";import"./VSelect-6cULGaKs.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VMenu-uGQ08lLr.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-EK6lutlp.js";import"./FSDialogSubmit-DX7v-bQC.js";import"./FSDialog-DDis1LZv.js";import"./FSCalendarTwin-BOAFgm4B.js";import"./VLocaleProvider-DXqXwWLA.js";import"./VBtn-D-LhJ3dz.js";import"./position-DEQ_0uLx.js";import"./FSClock-BWfeZ-3A.js";import"./FSSlider-TVZ6Ng-I.js";import"./VSlider-rdjvjGsf.js";import"./VSliderTrack-BW8mjQu6.js";import"./FSNumberField-DJOlcFaK.js";import"./FSForm-BW20bAAP.js";import"./rules-D0fAihRB.js";import"./time-Bx5qGCzd.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./FSAutocompleteField-DsvAthjB.js";import"./FSSearchField-Bth37n9l.js";import"./filter-DiBv2Dzq.js";import"./FSChip-CCYZX9wQ.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAutocomplete-CBxaYYg5.js";import"./startOfDay-C4pDH4rb.js";const Ze={title:"Shared/Components/Input fields/TermField",component:m,tags:["autodocs"],argTypes:{...C(m),variant:{control:{type:"select"},options:["default","before-after"]}}},a={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:t=>({components:{FSTermField:m},setup(){return{args:t}},template:`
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
