import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-Dy4CHwJa.js";import{F as E}from"./FSSelectEntitiesField-DfLGf0CO.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bufh6rgI.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Bu-WrLoy.js";import{s as a}from"./settings.mock-R12sM8LK.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CTGJ999y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DjgYHPTN.js";import"./useBreakpoints-D8HUYyiC.js";import"./useSlots-Ddz-sUtT.js";import"./FSCol-CyzNIZtc.js";import"./css-IlWIxs4w.js";import"./FSRow-CLxBRoty.js";import"./useColors-DMbWQhWE.js";import"./useRules-CErDn-1w.js";import"./attrs-MHE5gvkP.js";import"./index-BI76OI2z.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./VInput-OrlgBXV-.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./transition-tS_9Udhu.js";import"./density-DuAIjBIs.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./VLabel-mndI3ltD.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./intersectionObserver-CRRJyIGA.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./VProgressCircular-CNqPFnao.js";import"./FSEntityField-D8XkOwxw.js";import"./FSBaseField-BiDNsAMQ.js";import"./FSSelectField-Cy9BkzD9.js";import"./FSDialogMenu-CsDV6v7V.js";import"./FSCard-hSklYW75.js";import"./FSRouterLink-BCp2XJD5.js";import"./VDialog-jcMHEpwC.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSText-DyHD-Cuu.js";import"./FSIcon-DBs46x4g.js";import"./VSlideGroup-Co-hwGYY.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSToggleSet-CFmthXWd.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSTextField-seKhnypE.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./index-C1DMMsgz.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSLoader-ByKUGuPb.js";import"./elevation-CHOzWQ59.js";import"./FSRadio-BY_rwNXz.js";import"./VSelect-QwCruI6O.js";import"./VList-D8MowK1t.js";import"./border-CrIG6yb7.js";import"./variant-DVY32myd.js";import"./VImg-BhO_DhkL.js";import"./VMenu-DNPCrgL-.js";import"./FSColor-Dzukon6w.js";import"./FSDialogSelectEntities-PRHtALVa.js";import"./FSDialogSubmit-BocSl-88.js";import"./FSDialog-DbvnPVLM.js";import"./FSAutocompleteField-qMRBIEg8.js";import"./FSSearchField-CYopNG-l.js";import"./props-CkbQL5BV.js";import"./filter-Djvxy2sR.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Rt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: '',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: 'locations',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Rt as __namedExportsOrder,Qt as default};
