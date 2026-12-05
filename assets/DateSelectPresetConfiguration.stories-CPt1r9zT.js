import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-B6RQc5Th.js";import{F as l}from"./FSTermField-LrWGiU0_.js";import{F as P}from"./FSSelectDashboardDatePreset-CKjZHcWI.js";import{F as o}from"./FSDateSelectPresetConfiguration-CGrGtRKk.js";import{s as n}from"./settings.mock-ZmHeqt8y.js";import"./iframe-m08o5kpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DvAfbAg3.js";import"./useBreakpoints-DJoKUrd3.js";import"./useSlots-BVLtknpd.js";import"./FSCol-DAjYLgeg.js";import"./css-BGmNJHgH.js";import"./FSRow-B-YPupWd.js";import"./useColors-VFE5FEy3.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./index-CUJJFIT2.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./VInput-CW1Ju9Ae.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./transition-CFNV2pCy.js";import"./density-ZsICmP2G.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./intersectionObserver-DKEwcNCo.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./VProgressCircular-Dez56JIs.js";import"./FSSelectField-sol0eaKP.js";import"./FSDialogMenu-B9HeTslu.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSText-CgOKhj6k.js";import"./FSIcon--LO4mLZP.js";import"./VSlideGroup-BexqpcJi.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./FSBaseField-DRIwrBIo.js";import"./FSTextField-D2Ee3iEd.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./index-gl0j5S3a.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./FSFadeOut-BH871G6E.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BhaVndgd.js";import"./FSDialogSubmit-CLUcjEUv.js";import"./FSDialog-VpWKl6C7.js";import"./FSCalendarTwin-CXsWan3w.js";import"./useDateFormat-AyCVSn7-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-D1YYNShV.js";import"./VBtn-Dv01Sm9K.js";import"./position-CqAqlwdF.js";import"./FSClock-w4wjxuqE.js";import"./FSSlider-Cud3CMVd.js";import"./VSlider-KUP5RAHy.js";import"./VSliderTrack-D2_XP7Lq.js";import"./FSNumberField-DVeMyn8V.js";import"./FSForm-7tWzP2_y.js";import"./rules-CzNRaCTE.js";import"./time-Dga7M6Ko.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ir=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ir as __namedExportsOrder,mr as default};
