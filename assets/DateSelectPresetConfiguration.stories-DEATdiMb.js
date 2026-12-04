import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-Ci_r6xas.js";import{F as l}from"./FSTermField-D52j2M_d.js";import{F as P}from"./FSSelectDashboardDatePreset-SyU4rPoW.js";import{F as o}from"./FSDateSelectPresetConfiguration-BJR8QZuN.js";import{s as n}from"./settings.mock-ganAE9aq.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C0hD_rtU.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./css-B_AZAk4r.js";import"./FSRow-CA_gLnG8.js";import"./useColors-CjhsT2PJ.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./index-DFnmWODV.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./VInput-D4_Ml9uG.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./transition-6b1RHmDX.js";import"./density-CdvoM63E.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./intersectionObserver-DeAXVn_K.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./VProgressCircular-BVXw5LOz.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./FSIcon-kYxhQpBa.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSBaseField-DTaVVJzy.js";import"./FSTextField-CFF1H_s6.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-D5S4tL4I.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSDialog-Bw5cr8YC.js";import"./FSCalendarTwin-BJl1R2LV.js";import"./useDateFormat-ZPr8rFgC.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-MpJJyir2.js";import"./VBtn-lhwc0ATv.js";import"./position-0YWoewom.js";import"./FSClock-BKtD6bSG.js";import"./FSSlider-B5aZo5AP.js";import"./VSlider-dEHjZ_vU.js";import"./VSliderTrack-16fVHYlA.js";import"./FSNumberField-CBwCZ83-.js";import"./FSForm-zbBMr3d-.js";import"./rules-DI93F40R.js";import"./time-VB47T_lz.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},pr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: false,
    datePresetCode: '',
    startDate: 'now - 1d',
    endDate: 'now',
  },
}`,...(i=(m=t.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var p,s,a;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: true,
    datePresetCode: 'last-week',
    startDate: 'now - 1d',
    endDate: 'now',
  },
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,pr as __namedExportsOrder,ir as default};
