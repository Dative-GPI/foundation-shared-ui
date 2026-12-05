import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-CcHxDLps.js";import{F as E}from"./FSSelectEntitiesField-CD2Z_kp7.js";import{F as P}from"./FSSelectDashboardEntityPreset-D8xM-4j_.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Dihyl2vA.js";import{s as a}from"./settings.mock-ELr8Z0Mp.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BZxavCRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BCBhT3KO.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useSlots-DsjYBm-Z.js";import"./FSCol-CUsSAbns.js";import"./css-E5CjE1ac.js";import"./FSRow-CY84yEQi.js";import"./useColors-BLLxtA7t.js";import"./useRules-CFsXxy-b.js";import"./attrs-MHE5gvkP.js";import"./index-CiE2Z3PH.js";import"./VDefaultsProvider-p0CLmfWl.js";import"./VInput-JVfkYZK0.js";import"./VIcon-BI2tm2Vi.js";import"./color-C9_cIWFp.js";import"./size-NRX1d6RP.js";import"./transition-xNGgt7aB.js";import"./density-D5kwS2sX.js";import"./VSelectionControl-BflILHjd.js";import"./index-BcEGx48X.js";import"./VLabel-QUihaUxW.js";import"./loader-BU0nveR8.js";import"./VProgressLinear-CIv1xKnS.js";import"./intersectionObserver-CbNC3_ba.js";import"./anchor-DdgIBpXv.js";import"./rounded-DOIC99Ya.js";import"./VProgressCircular-DTs9W1xD.js";import"./FSEntityField-DOp0medB.js";import"./FSBaseField-B5nHxDqw.js";import"./FSSelectField-6yl7WzLm.js";import"./FSDialogMenu-C2XmKTzX.js";import"./FSCard--bR-FrhF.js";import"./FSRouterLink-CI7iuyml.js";import"./VDialog-DocYzSXN.js";import"./VOverlay-CSi2ILXg.js";import"./easing-DY7PVvcf.js";import"./lazy-ZE2MeIL8.js";import"./router-CHQ2X4T-.js";import"./scopeId-Dc0iMhT3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DwrF_5fr.js";import"./FSSlideGroup-o7j4Tdow.js";import"./FSButtonNextIcon-Cof5fOtm.js";import"./FSButton-DNCgQfvQ.js";import"./FSText-BAeVnxsh.js";import"./FSIcon-BcAJg67h.js";import"./VSlideGroup-YBkeJ-PR.js";import"./group-CKOpnvAN.js";import"./VSlideGroupItem-BMLU8lN8.js";import"./FSToggleSet-BlXt0Eik.js";import"./FSWrapGroup-dZNNEWqR.js";import"./FSTextField-B51kAfcL.js";import"./VTextField-ft1gneHh.js";import"./VField-Wz_zi0mc.js";import"./index-BBa1aQ21.js";import"./FSCheckbox-D2V0bl9_.js";import"./VCheckboxBtn-BqF07Qjm.js";import"./FSFadeOut-CbXTwfjp.js";import"./FSLoader-CMqd1ENa.js";import"./elevation-M7cRaBQE.js";import"./FSRadio-TcRgkeZY.js";import"./VSelect-Bv4pQjRI.js";import"./VList-D6YVGQ1J.js";import"./border-Cp85zVvy.js";import"./variant-CmLOZOkn.js";import"./VImg-CaiQLn-k.js";import"./VMenu-CDh8AnSm.js";import"./FSColor-BRHycRYq.js";import"./FSDialogSelectEntities-CbChJZn_.js";import"./FSDialogSubmit-6muyqH36.js";import"./FSDialog-cF2QGMuc.js";import"./FSAutocompleteField-CcQS-mXz.js";import"./FSSearchField-7Uyby4vH.js";import"./filter-DlO_tevz.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Qt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Qt as __namedExportsOrder,Nt as default};
