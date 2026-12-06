import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-1_55fmxH.js";import{F as E}from"./FSSelectEntitiesField-BNOAoKm4.js";import{F as P}from"./FSSelectDashboardEntityPreset-By3iH7Dg.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Cay6ebxe.js";import{s as a}from"./settings.mock-C5aSdEZY.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Duwswhw1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CqXvgxxs.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSCol-BiSBu27b.js";import"./css-CLUuspLV.js";import"./FSRow-CyEp6LcL.js";import"./useColors-DsH6avu4.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./index-Cg95I4zE.js";import"./VDefaultsProvider-B4tgowIR.js";import"./VInput-D4JaZ_2l.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./intersectionObserver-Cz50ouP1.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./VProgressCircular-Q6l0bLoG.js";import"./FSEntityField-D1sXlpj1.js";import"./FSBaseField-BIvkxBA2.js";import"./FSSelectField-C4WO2wG6.js";import"./FSDialogMenu-pcvLyZOV.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSText-DXWjq02O.js";import"./FSIcon-BQceSjse.js";import"./VSlideGroup-SuY598zY.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSToggleSet-8NnOeMxZ.js";import"./FSWrapGroup-CeDj17yL.js";import"./FSTextField-Bt1M9K3Q.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./index-BMb19Gtn.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./FSRadio-D4PCjjlv.js";import"./VSelect-CvZ0-Wyu.js";import"./VList-BDJkS8Ko.js";import"./border-CmqdsQQ4.js";import"./variant-DLNamOWj.js";import"./VImg-rfkyEeN7.js";import"./VMenu-BAiEAXQJ.js";import"./FSColor-ypuefL5T.js";import"./FSDialogSelectEntities-CHI3-7ws.js";import"./FSDialogSubmit-d5xbL-ni.js";import"./FSDialog-BXFsGoRS.js";import"./FSAutocompleteField-Dw8Xp6ZY.js";import"./FSSearchField-CfaVm4xW.js";import"./props-CkbQL5BV.js";import"./filter-B0XVDhBO.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
