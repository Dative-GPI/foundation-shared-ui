import{a as g,b as u}from"./properties-Qw-O9fbT.js";import D from"./FSSwitch-DwXgQ6rS.js";import{F as l}from"./FSTermField-Cr81JmLb.js";import{F as P}from"./FSSelectDashboardDatePreset-CEEBqNnV.js";import{F as o}from"./FSDateSelectPresetConfiguration-C8b-8a_N.js";import{s as n}from"./settings.mock-BewzXONP.js";import"./iframe-DCShB-YT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BmIWtC-4.js";import"./useBreakpoints-SI6kURv0.js";import"./useSlots-BCTY6I8h.js";import"./FSCol-CW9w_jFJ.js";import"./css-B95V08Qz.js";import"./FSRow-BRUz8C5e.js";import"./useColors-DV2JO-RJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./index-BWWq-r2K.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./VInput-wklDkECJ.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./transition-zT-vWVdu.js";import"./density-SMNsfjKz.js";import"./VSelectionControl-DcqPXNMY.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./intersectionObserver-BEsCRQVN.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./VProgressCircular-Cge7DoVz.js";import"./FSSelectField-M3S5bxmn.js";import"./FSDialogMenu-C725ksaX.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./VDialog-Dc4bXxUx.js";import"./VOverlay-G62JdHKg.js";import"./easing-DY7PVvcf.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Db6f4Ci_.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSText-BhZEvkyh.js";import"./FSIcon-BMPa4YUc.js";import"./VSlideGroup-BowKuZQZ.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSToggleSet-DznGkzbJ.js";import"./FSWrapGroup-Bia2GT6y.js";import"./FSBaseField-BPTLlCSs.js";import"./FSTextField-3PvWni6A.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./index-UiRQittj.js";import"./FSCheckbox-CZgBZNn_.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./FSRadio-Dx1f-x0q.js";import"./VSelect-BCcziGiK.js";import"./VList-BRiyuE7r.js";import"./border-BFSXOvKu.js";import"./variant-B2FcwuGG.js";import"./VImg-n3OB9Ox1.js";import"./VMenu-BOQh3k5G.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-DzRf1gtp.js";import"./FSDialogSubmit-apGw_DTA.js";import"./FSDialog-BXBnqtj1.js";import"./FSCalendarTwin-CW4YFtIN.js";import"./useDateFormat-DsoHTFnW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-CLX9FB_o.js";import"./VBtn-CEMYX4Vq.js";import"./position-CYoph8Bw.js";import"./FSClock-B5VLjLSl.js";import"./FSSlider-DPPAM9Py.js";import"./VSlider-DxBsFotM.js";import"./VSliderTrack-DbwQEHIH.js";import"./FSNumberField-CA5prRSz.js";import"./FSForm-DRecX18b.js";import"./rules-BIU1n_Ep.js";import"./time-DMiHJE_k.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const mr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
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
