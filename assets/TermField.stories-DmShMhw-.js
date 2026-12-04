import{W as A,a6 as b,r as h,c as r}from"./iframe-Mi2eNX2m.js";import{a as C}from"./properties-Qw-O9fbT.js";import{F as w}from"./FSCol-BOD_w1bJ.js";import{F as Z}from"./FSText-nAnQandJ.js";import{F as R}from"./FSDivider-CTl_LIkx.js";import{F as m}from"./FSTermField-Dpbv2WET.js";import U from"./FSTextField-D4hvv6fX.js";import{F as V}from"./FSAutocompleteTimeZone-B-CoJ9C7.js";import{u as L}from"./useDateExpression-D7Kfz9kp.js";import{u as y}from"./useDateFormat-0wJUjE-G.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./useColors-ID7wYEyi.js";import"./useSlots-SJVUhN_d.js";import"./FSRow-DwHOXwQy.js";import"./FSSelectField-I0zNTr4X.js";import"./FSDialogMenu-15kfPiBA.js";import"./FSCard-Bi3yHnRH.js";import"./FSRouterLink-rgKTqnzA.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./anchor-q-uUiDsq.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./transition-Bz-WQG0V.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./VDefaultsProvider-D61k8P8W.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSSpan-BB0fkNzc.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./VSlideGroup-Ojf8MK3G.js";import"./index-DzpMdIL-.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./VInput-FfklJrH8.js";import"./density-DwCNQOys.js";import"./FSBaseField-hVnOEn1q.js";import"./FSCheckbox-DJYKeBtY.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-Csb1dsY1.js";import"./FSDialogSubmit-kY0ayqfw.js";import"./FSDialog-CPo28q0K.js";import"./FSCalendarTwin-YmNL1nCV.js";import"./VLocaleProvider-CTLkmuqU.js";import"./VBtn-Y9b4XKRs.js";import"./position-DXF1JlLo.js";import"./FSClock-kBKXXsAm.js";import"./FSSlider-Dy4etdRv.js";import"./VSlider-DdISUctl.js";import"./VSliderTrack-DQgCm5k9.js";import"./FSNumberField-BJVho2aT.js";import"./FSForm-CD6mJN76.js";import"./rules-BEFElvYU.js";import"./time-D-l-SdYT.js";import"./times-CqUFey1a.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./FSAutocompleteField-K55yVdsJ.js";import"./FSSearchField-DEKxMiYQ.js";import"./filter-wUlvuFHk.js";import"./FSChip-Dz4qtTIg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAutocomplete-9Xs_JFyr.js";import"./startOfDay-C4pDH4rb.js";const Ze={title:"Shared/Components/Input fields/TermField",component:m,tags:["autodocs"],argTypes:{...C(m),variant:{control:{type:"select"},options:["default","before-after"]}}},a={args:{startDate:"now - 1d",endDate:"now",variant:"default"},render:t=>({components:{FSTermField:m},setup(){return{args:t}},template:`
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
