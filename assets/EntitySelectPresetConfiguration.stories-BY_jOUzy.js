import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-IZwtZACd.js";import{F as E}from"./FSSelectEntitiesField-CVjo2IjA.js";import{F as P}from"./FSSelectDashboardEntityPreset-4w4Ud5Ne.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BuCcDtow.js";import{s as a}from"./settings.mock-C_5e6Y0v.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-D66aMssq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-5ne5ewzW.js";import"./useBreakpoints-DA4C5BU1.js";import"./useSlots-DYTPHP8z.js";import"./FSCol-ZQsvlvlu.js";import"./css-CSYD2b8o.js";import"./FSRow-lMkV5MGu.js";import"./useColors-CBh8UXXb.js";import"./useRules-DNolPdez.js";import"./attrs-MHE5gvkP.js";import"./index-BWRjBuYh.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./VInput-D9j8lXs_.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";import"./transition-lGG7H3s-.js";import"./density-Dpw5K7Y6.js";import"./VSelectionControl-Bzy7EdIS.js";import"./index-gRDotd2t.js";import"./VLabel-9o3cZGzS.js";import"./loader-4QB1KYlc.js";import"./VProgressLinear-CKyyX948.js";import"./intersectionObserver-DmWHhma8.js";import"./anchor-3Q5UAXgw.js";import"./rounded-C1bO1qni.js";import"./VProgressCircular-BtIpFCUL.js";import"./FSEntityField-CZQ4N1lo.js";import"./FSBaseField-Db74vm8i.js";import"./FSSelectField-DKOSt-X5.js";import"./FSDialogMenu-wyKu3pGt.js";import"./FSCard-BSSNnuQR.js";import"./FSRouterLink-CHcsiFxb.js";import"./VDialog-CPsG7Or1.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSText-DuJMK2v2.js";import"./FSIcon-BOKikhNu.js";import"./VSlideGroup-ndNF53wm.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSToggleSet-DskR3zHf.js";import"./FSWrapGroup-OvIYOfsF.js";import"./FSTextField-DKepci-n.js";import"./VTextField-DkYL3zpV.js";import"./VField-CZfr1xHe.js";import"./index-B3D3jRU_.js";import"./FSCheckbox-BsdjMYht.js";import"./VCheckboxBtn-cE2PFBrL.js";import"./FSFadeOut-B6zgWQx0.js";import"./FSLoader-Di3FCchD.js";import"./elevation-CVupcpGk.js";import"./FSRadio-DO6ikW5S.js";import"./VSelect-0U-VgNcN.js";import"./VList-3rbLDfRW.js";import"./border-Ua3jKm5W.js";import"./variant-DzbJDwLD.js";import"./VImg-DuMd95wV.js";import"./VMenu-C3rRjNHs.js";import"./FSColor-YZC5ntNZ.js";import"./FSDialogSelectEntities-I2uEVRwJ.js";import"./FSDialogSubmit-Deiak0pp.js";import"./FSDialog-5UFMsj-Q.js";import"./FSAutocompleteField-DRJXZg35.js";import"./FSSearchField-CjXnGfmm.js";import"./filter-CVHbP3ym.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
