import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-BbkLpL5f.js";import{F as E}from"./FSSelectEntitiesField-v4iiP3XB.js";import{F as P}from"./FSSelectDashboardEntityPreset-CeZwWyk8.js";import{F as r}from"./FSEntitySelectPresetConfiguration-OKwP6en3.js";import{s as a}from"./settings.mock-CUjpMhmE.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DbScePhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BessVZtE.js";import"./useBreakpoints-CRuIxWVI.js";import"./useSlots-B0rU1NU8.js";import"./FSCol-CKZq2EvR.js";import"./css-DFC7C-8P.js";import"./FSRow-KxCttluq.js";import"./useColors-DZetX1di.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./index-BdAzZl9u.js";import"./VDefaultsProvider-DsF6priO.js";import"./VInput-DVgxgI8E.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./VSelectionControl-C1HjXDoT.js";import"./index-loGY-G00.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./intersectionObserver-ze4CBjuC.js";import"./anchor-C1eEl0Tq.js";import"./rounded-lfFEd5Ga.js";import"./VProgressCircular-CAc1zZbz.js";import"./FSEntityField-D8Sbm04i.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSelectField-DiR200h-.js";import"./FSDialogMenu-DVmLqF-5.js";import"./FSCard-BBWKVJLI.js";import"./FSRouterLink-TpoWe-yy.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSButton-NYV3j1zR.js";import"./FSText-DzRySWY-.js";import"./FSIcon-wxqPtTHy.js";import"./VSlideGroup-D93dHD5J.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSTextField-DAhXrncv.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./index-BZ2Mj75K.js";import"./FSCheckbox-BSVS-zvf.js";import"./VCheckboxBtn-CN8MxMVC.js";import"./FSFadeOut-B6BfkPSn.js";import"./FSLoader-CwWJAzCZ.js";import"./elevation-BrfciMWJ.js";import"./FSRadio-CElRSnBQ.js";import"./VSelect-DzmVQVhG.js";import"./VList-DcI0WT_M.js";import"./border-Cf6HGaa6.js";import"./variant-CB4J1Ndf.js";import"./VImg-DyQAr-SV.js";import"./VMenu-WJAo7GY6.js";import"./FSColor-DROPRidR.js";import"./FSDialogSelectEntities-UT9PRR34.js";import"./FSDialogSubmit-DF1P1_4t.js";import"./FSDialog-CUnJcWj_.js";import"./FSAutocompleteField-D6EiwdkD.js";import"./FSSearchField-CtgYz-8J.js";import"./props-CkbQL5BV.js";import"./filter-NGZk1QP9.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
