import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-CtLEr6vF.js";import{F as E}from"./FSSelectEntitiesField-B4xwYz-H.js";import{F as P}from"./FSSelectDashboardEntityPreset-C5hyicf4.js";import{F as r}from"./FSEntitySelectPresetConfiguration-bXvYJusL.js";import{s as a}from"./settings.mock-TLEfZ7tR.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-QyqT_2C4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSCol-DMOCFiX8.js";import"./css-1aRicoCy.js";import"./FSRow-xJ-qW8-Z.js";import"./useColors-ZRmFGePm.js";import"./useRules-DQKIhHe6.js";import"./attrs-MHE5gvkP.js";import"./index-BJpyORQ1.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./intersectionObserver-1kdTzm0k.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./VProgressCircular-BqwXfPEn.js";import"./FSEntityField-Cc2UqhJD.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSelectField-CdwTEbqX.js";import"./FSDialogMenu-Ddivi6QP.js";import"./FSCard-DScNKM0y.js";import"./FSRouterLink-5sxPwtsQ.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./easing-DY7PVvcf.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D20JI_Hb.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSText-D3E8ajF9.js";import"./FSIcon-DWFB6_mQ.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./FSTextField-BjafCj9E.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./index-7uazTp-I.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./FSColor-CCmqYmuG.js";import"./FSDialogSelectEntities-s1B4aYUt.js";import"./FSDialogSubmit-Cqi41LBJ.js";import"./FSDialog-CEz11sF7.js";import"./FSAutocompleteField-SI6XV_6U.js";import"./FSSearchField-BqdP2IoP.js";import"./props-CkbQL5BV.js";import"./filter-BZY3XmcU.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
