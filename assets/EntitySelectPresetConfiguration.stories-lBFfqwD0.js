import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-Ci_r6xas.js";import{F as E}from"./FSSelectEntitiesField-DPGWznr0.js";import{F as P}from"./FSSelectDashboardEntityPreset-CGZ5V4vb.js";import{F as r}from"./FSEntitySelectPresetConfiguration-9TTB7Xck.js";import{s as a}from"./settings.mock-ganAE9aq.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C0hD_rtU.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSCol-CbFaK-Y1.js";import"./css-B_AZAk4r.js";import"./FSRow-CA_gLnG8.js";import"./useColors-CjhsT2PJ.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./index-DFnmWODV.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./VInput-D4_Ml9uG.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./transition-6b1RHmDX.js";import"./density-CdvoM63E.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./intersectionObserver-DeAXVn_K.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./VProgressCircular-BVXw5LOz.js";import"./FSEntityField-DkgqgW8a.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSText-C9yQxUsL.js";import"./FSIcon-kYxhQpBa.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSTextField-CFF1H_s6.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-X_8bFy3h.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./FSColor-DFSmAlPn.js";import"./FSDialogSelectEntities-Dg8fqkpu.js";import"./FSDialogSubmit-D9-8ppWR.js";import"./FSDialog-Bw5cr8YC.js";import"./FSAutocompleteField-BJM9ZhGP.js";import"./FSSearchField-CFXJchDd.js";import"./filter-WQ6XVx5a.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
