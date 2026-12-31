import{a as g,b as u}from"./properties-BMq2UD_t.js";import D from"./FSSwitch-CtLEr6vF.js";import{F as l}from"./FSTermField-C-qpW5CU.js";import{F as P}from"./FSSelectDashboardDatePreset-BcIzaSZM.js";import{F as o}from"./FSDateSelectPresetConfiguration-_qBNn60W.js";import{s as n}from"./settings.mock-TLEfZ7tR.js";import"./iframe-QyqT_2C4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSCol-DMOCFiX8.js";import"./css-1aRicoCy.js";import"./FSRow-xJ-qW8-Z.js";import"./useColors-ZRmFGePm.js";import"./useRules-DQKIhHe6.js";import"./attrs-MHE5gvkP.js";import"./index-BJpyORQ1.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./VProgressCircular-BqwXfPEn.js";import"./FSSelectField-CdwTEbqX.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRouterLink-5sxPwtsQ.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSText-D3E8ajF9.js";import"./FSIcon-DWFB6_mQ.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./FSBaseField-CAiNz-mM.js";import"./FSTextField-BjafCj9E.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./index-7uazTp-I.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./dates-DFP4a3ym.js";import"./FSDateTimeRangeField-BnOevMrK.js";import"./FSDialogSubmit-Cqi41LBJ.js";import"./FSDialog-CEz11sF7.js";import"./FSForm-Dh_rjLEa.js";import"./FSCalendarTwin-Cx_SgGFH.js";import"./useDateFormat-D2ofqUhJ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./VLocaleProvider-DGYxQv9e.js";import"./VBtn-BKA0HRFs.js";import"./position-BaCKu1Px.js";import"./FSClock-zFT-xg10.js";import"./FSSlider-Dx-IYCQA.js";import"./VSlider-C6NFSRDC.js";import"./VSliderTrack-J4E32usV.js";import"./useConfirmEdit-BOivMZZv.js";import"./FSNumberField-D1kynqJP.js";import"./props-CkbQL5BV.js";import"./useCompositeValue-RJwDVFlA.js";import"./rules-T_AAHVU9.js";import"./time-CL-oOhFr.js";import"./times-CqUFey1a.js";import"./applications-WAjZkOx7.js";const ar={title:"Core/Components/WidgetConfigurations/DateSelectPresetConfiguration",component:o,tags:["autodocs"],argTypes:{...u([D,P,l],o),...g(o)}},d={render:c=>({components:{FSDateSelectPresetConfiguration:o},setup(){return{args:c}},template:`
      <FSDateSelectPresetConfiguration
        v-model:useDatePreset="args.useDatePreset"
        v-model:datePresetCode="args.datePresetCode"
        v-model:startDate="args.startDate"
        v-model:endDate="args.endDate"
        v-bind="args"
      />
    `})},t={...d,args:{settings:n,useDatePreset:!1,datePresetCode:"",startDate:"now - 1d",endDate:"now"}},r={...d,args:{settings:n,useDatePreset:!0,datePresetCode:"last-week",startDate:"now - 1d",endDate:"now"}},nr=["CustomDate","UsePreset"];var e,m,i;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: false,
    datePresetCode: "",
    startDate: "now - 1d",
    endDate: "now",
  },
}`,...(i=(m=t.parameters)==null?void 0:m.docs)==null?void 0:i.source}}};var p,s,a;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useDatePreset: true,
    datePresetCode: "last-week",
    startDate: "now - 1d",
    endDate: "now",
  },
}`,...(a=(s=r.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{t as CustomDate,r as UsePreset,nr as __namedExportsOrder,ar as default};
