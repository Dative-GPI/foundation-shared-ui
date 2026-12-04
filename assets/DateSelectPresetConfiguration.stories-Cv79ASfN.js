import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-B516TrgF.js";import{F as l}from"./FSTermField-DjV33pR4.js";import{F as P}from"./FSSelectDashboardDatePreset-D7ANy5cM.js";import{F as o}from"./FSDateSelectPresetConfiguration-Dsg9GKs5.js";import{s as n}from"./settings.mock-lHjv47nJ.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DCcJhXII.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useSlots-BcMWqHgk.js";import"./FSCol-CyS6Xbs4.js";import"./css-b9clbzqz.js";import"./FSRow-Bf0_rEGm.js";import"./useColors-DM2uc4hv.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./index-USpEXbTj.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./VInput-DalkDNMl.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./VSelectionControl-D97FYtT4.js";import"./index-udpLoWau.js";import"./VLabel-CHLyZ6U8.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./intersectionObserver-CUWXNr_f.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./VProgressCircular-CiEv4GLy.js";import"./FSSelectField-CfAWYplE.js";import"./FSDialogMenu-H3p2wm6W.js";import"./FSCard-d-UG1ugV.js";import"./FSRouterLink-EjJeIo1b.js";import"./VDialog-xsXXkEup.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSButton-BWw-DcjC.js";import"./FSText-BA6K_Ux5.js";import"./FSIcon-CkifHRCh.js";import"./VSlideGroup-DFlbS9hc.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSBaseField-CWq941Es.js";import"./FSTextField-D0PPDsxX.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./index-9C63Hyvt.js";import"./FSCheckbox-CBr7kngP.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./FSFadeOut-BcG5oJmV.js";import"./FSLoader-C-W6Bz2o.js";import"./elevation-JLz0Qlkt.js";import"./FSRadio-M98W3yTN.js";import"./VSelect-CemEdwwD.js";import"./VList-CvKz0kz8.js";import"./border-B-xsIC4j.js";import"./variant-grU4c8dR.js";import"./VImg-BZ0w_P65.js";import"./VDivider-D-C-M01s.js";import"./VMenu-BUYag6TQ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BrPMrFB3.js";import"./FSDialogSubmit-C-O6v8KM.js";import"./FSDialog-BzhM9D-K.js";import"./FSCalendarTwin-DDEZRTow.js";import"./useDateFormat-CliubZGt.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CN02s0h5.js";import"./VBtn-CyG6XtxQ.js";import"./position-BvIKENM5.js";import"./FSClock-fbGJY8yv.js";import"./FSSlider-BAjtxh2t.js";import"./VSlider-f_VtLWaY.js";import"./VSliderTrack-CSdHfajR.js";import"./FSNumberField-tX1hWzER.js";import"./FSForm-BgBUlQZn.js";import"./rules-CBZBphUG.js";import"./time-nRWAlk5e.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ir={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
