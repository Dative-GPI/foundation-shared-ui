import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-Bpw1nop-.js";import{F as E}from"./FSSelectEntitiesField-L_3yI25r.js";import{F as P}from"./FSSelectDashboardEntityPreset-CVrXaoU-.js";import{F as r}from"./FSEntitySelectPresetConfiguration-CFLtpU0g.js";import{s as a}from"./settings.mock-BnlOpzCR.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useBreakpoints-BxP3qh29.js";import"./FSCol-B-fQlsqm.js";import"./css-FmQSOGkq.js";import"./FSRow-BXcZH9Yg.js";import"./useColors-D9zcCcLj.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./index-BL6Fe43C.js";import"./VDefaultsProvider-CdMpZFiy.js";import"./VInput-Aamkoi3v.js";import"./VIcon-Cyg6lLFJ.js";import"./color-DBZ401Qc.js";import"./size-BcjBLUuf.js";import"./transition-C5t6RN5C.js";import"./density-DbeSM5FU.js";import"./VSelectionControl-D-0TZaGQ.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./loader-DlUsJnP1.js";import"./VProgressLinear-C0UuMv6j.js";import"./intersectionObserver-CfzksODW.js";import"./anchor-DE1dbtGr.js";import"./rounded-uxzZ7CDI.js";import"./VProgressCircular-CX-ksFPS.js";import"./FSEntityField-Fw7GheUU.js";import"./FSBaseField-Dmhu1o2Y.js";import"./FSSelectField-ntV3IPNK.js";import"./FSDialogMenu-BfHY41PK.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./VDialog-s5PH2yIz.js";import"./VOverlay-DA8SJlpx.js";import"./easing-DY7PVvcf.js";import"./lazy-BkR7gRkd.js";import"./router-D1oVUHuh.js";import"./scopeId-DrXc3xPE.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CyPpdojl.js";import"./FSSlideGroup-mYGFmBNc.js";import"./FSButtonNextIcon-DHWZaopS.js";import"./FSButton-IOjgFtgv.js";import"./FSText-BrIEZV9y.js";import"./FSIcon-DgVXcX6T.js";import"./VSlideGroup-BVFpSSpR.js";import"./group-CsIgG3wi.js";import"./VSlideGroupItem-Cyd3XMu6.js";import"./FSToggleSet-DB14Vr_5.js";import"./FSWrapGroup-Dwja3nYn.js";import"./FSTextField-BzW_7zut.js";import"./VTextField-DG1HdYMr.js";import"./VField-BRM9DguZ.js";import"./index-CeMmhNdC.js";import"./FSCheckbox-CuBZTVlv.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./FSFadeOut-D4dDLL3V.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./FSRadio-CFaiaPrZ.js";import"./VSelect-g9gcISAN.js";import"./VList-DwVBH2Es.js";import"./border-CHyTgpqB.js";import"./variant-D_dPUd-D.js";import"./VImg-B8O2Rfkt.js";import"./VMenu-BDO7gyAa.js";import"./FSColor-BqaC5ANw.js";import"./FSDialogSelectEntities-BeQjv9r0.js";import"./FSDialogSubmit-37HDLdkX.js";import"./FSDialog-C8chxlPe.js";import"./FSAutocompleteField-W-2nSvjx.js";import"./FSSearchField-CizmVuxP.js";import"./props-CkbQL5BV.js";import"./filter-BkIcJp1X.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Vt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: "",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: "locations",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Vt as __namedExportsOrder,Rt as default};
