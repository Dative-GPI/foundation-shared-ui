import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-1_55fmxH.js";import{F as l}from"./FSTermField-Czn5ei0P.js";import{F as P}from"./FSSelectDashboardDatePreset-tjMDnpbk.js";import{F as o}from"./FSDateSelectPresetConfiguration-Dc9KOOGg.js";import{s as n}from"./settings.mock-C5aSdEZY.js";import"./iframe-Duwswhw1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CqXvgxxs.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSCol-BiSBu27b.js";import"./css-CLUuspLV.js";import"./FSRow-CyEp6LcL.js";import"./useColors-DsH6avu4.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./index-Cg95I4zE.js";import"./VDefaultsProvider-B4tgowIR.js";import"./VInput-D4JaZ_2l.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./intersectionObserver-Cz50ouP1.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./VProgressCircular-Q6l0bLoG.js";import"./FSSelectField-C4WO2wG6.js";import"./FSDialogMenu-pcvLyZOV.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSText-DXWjq02O.js";import"./FSIcon-BQceSjse.js";import"./VSlideGroup-SuY598zY.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSToggleSet-8NnOeMxZ.js";import"./FSWrapGroup-CeDj17yL.js";import"./FSBaseField-BIvkxBA2.js";import"./FSTextField-Bt1M9K3Q.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./index-BMb19Gtn.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./FSRadio-D4PCjjlv.js";import"./VSelect-CvZ0-Wyu.js";import"./VList-BDJkS8Ko.js";import"./border-CmqdsQQ4.js";import"./variant-DLNamOWj.js";import"./VImg-rfkyEeN7.js";import"./VMenu-BAiEAXQJ.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-MPCWsIlZ.js";import"./FSDialogSubmit-d5xbL-ni.js";import"./FSDialog-BXFsGoRS.js";import"./FSForm-C7GE1uIM.js";import"./FSCalendarTwin-L-BMsHqY.js";import"./useDateFormat-BZsOaggl.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-BCCKkSJy.js";import"./VBtn-HwK00jf9.js";import"./position-CdBOdUB1.js";import"./FSClock-CteSB7zO.js";import"./FSSlider-CmpLi-GZ.js";import"./VSlider-D5-_XUzL.js";import"./VSliderTrack-BrD7JSXE.js";import"./useConfirmEdit-C-uBmJKK.js";import"./FSNumberField-NPBD8tLK.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-BCXQ3g74.js";import"./rules-y_5UqQmn.js";import"./time-VzjD-Czl.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const sr={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},ar=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,ar as __namedExportsOrder,sr as default};
