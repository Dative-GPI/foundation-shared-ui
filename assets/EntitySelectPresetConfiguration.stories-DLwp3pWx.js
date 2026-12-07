import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-D-QoXrUk.js";import{F as E}from"./FSSelectEntitiesField-DenlwSWo.js";import{F as P}from"./FSSelectDashboardEntityPreset-2FI0OMmk.js";import{F as r}from"./FSEntitySelectPresetConfiguration-MBJOg_Aq.js";import{s as a}from"./settings.mock-c5Wn3DZY.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Dq1Ehh4q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cl21WZfD.js";import"./useBreakpoints-DSuMSXmM.js";import"./useSlots-BgZlUOGR.js";import"./FSCol-DCvxQM3q.js";import"./css-B9V64UKu.js";import"./FSRow-DCXGlgzb.js";import"./useColors-DxKxWZRM.js";import"./useRules-TualVcx4.js";import"./attrs-MHE5gvkP.js";import"./index-Bnthc0We.js";import"./VDefaultsProvider-3hTfohez.js";import"./VInput-Df3DLbaP.js";import"./VIcon-aOXE7672.js";import"./color-C6JC4OL3.js";import"./size-Drv_KcCh.js";import"./transition-CRPs7TJ0.js";import"./density-RscNfGJd.js";import"./VSelectionControl-CxLpy4f5.js";import"./index-ClEsxbkz.js";import"./VLabel-Fj21kCeb.js";import"./loader-BD12PpZ3.js";import"./VProgressLinear-ApTqAWDa.js";import"./intersectionObserver-BG2eFXjj.js";import"./anchor-Blcq0h28.js";import"./rounded-BXJJwnBn.js";import"./VProgressCircular-inKIda1-.js";import"./FSEntityField-pk0X0JDf.js";import"./FSBaseField-SQ7FYpq6.js";import"./FSSelectField-DmA2Z7jU.js";import"./FSDialogMenu-CSBj9yLI.js";import"./FSCard-Clo5ybFh.js";import"./FSRouterLink-D8AawwqJ.js";import"./VDialog-C1C1bFjM.js";import"./VOverlay-DRGfGomS.js";import"./easing-DY7PVvcf.js";import"./lazy-CWGSIwL6.js";import"./router-C2bVSAjt.js";import"./scopeId-eRyiOSUB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-__XE_iwA.js";import"./FSSlideGroup-DeDkKPC5.js";import"./FSButtonNextIcon-Db_BwwZw.js";import"./FSButton-D-jQhIIy.js";import"./FSText-LAMX95Ai.js";import"./FSIcon-BmVDCr68.js";import"./VSlideGroup-Bwy46KNo.js";import"./group-D1avFdnx.js";import"./VSlideGroupItem-Ce1r3ksy.js";import"./FSToggleSet-DI8mY3z8.js";import"./FSWrapGroup-CNoApGBX.js";import"./FSTextField-BY01MaMW.js";import"./VTextField-BIybgdjo.js";import"./VField-B9oxpiEF.js";import"./index-DR_ZhA5S.js";import"./FSCheckbox-Cc0AQpPQ.js";import"./VCheckboxBtn-B9BQsQ8L.js";import"./FSFadeOut-BYrK3E-v.js";import"./FSLoader-C8EXawyW.js";import"./elevation-DRsS3IpH.js";import"./FSRadio-2HCPmXVZ.js";import"./VSelect-CR9gJ2Wc.js";import"./VList-rGPN1D6f.js";import"./border-DAHdZIq2.js";import"./variant-BMOsf8k7.js";import"./VImg-B1d_uma7.js";import"./VMenu-BqdMWdC_.js";import"./FSColor-B4axZ8xz.js";import"./FSDialogSelectEntities-BD6lX7BW.js";import"./FSDialogSubmit-BQguFI3b.js";import"./FSDialog-48eoMXP3.js";import"./FSAutocompleteField-Br7IIE82.js";import"./FSSearchField-QolVaZ3r.js";import"./props-CkbQL5BV.js";import"./filter-BrUIOryu.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
