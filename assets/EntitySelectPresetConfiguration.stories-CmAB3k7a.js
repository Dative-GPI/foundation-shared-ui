import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-CWzDogRG.js";import{F as E}from"./FSSelectEntitiesField-0YhmqMYw.js";import{F as P}from"./FSSelectDashboardEntityPreset-CLpct7cS.js";import{F as r}from"./FSEntitySelectPresetConfiguration-yQHIbF2m.js";import{s as a}from"./settings.mock-C3ztYxp5.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BWkz3moe.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSCol-DNgwMTem.js";import"./css-DthV2IIm.js";import"./FSRow-BVT90Aq6.js";import"./useColors-BZLP6eyM.js";import"./useRules-CQH34zgf.js";import"./attrs-MHE5gvkP.js";import"./index-CxnwP1z-.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./VInput-CQOh_CcD.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./transition-Du38m7OC.js";import"./density-D00MT1Gd.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./VLabel-DM1p1dGO.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./intersectionObserver-C_gYZRgl.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./VProgressCircular-7Xm89zxN.js";import"./FSEntityField-qDOILeB8.js";import"./FSBaseField-N7mV4Iut.js";import"./FSSelectField-CE2XjqVU.js";import"./FSDialogMenu-CzsSacQ0.js";import"./FSCard-x9TF_mlB.js";import"./FSRouterLink-BKlGeId2.js";import"./VDialog-CMLC_GJ_.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSText-C8cGhKZA.js";import"./FSIcon-DylxsUMw.js";import"./VSlideGroup-CdRwRqKp.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSToggleSet-CdJ2fcpd.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSTextField-Bu7t3PY8.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./index-Bd-Te2RF.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./FSFadeOut-wvefsOxF.js";import"./FSLoader-Cj_cPNHi.js";import"./elevation-BXbr4dMt.js";import"./FSRadio-Bd9gLhbM.js";import"./VSelect-DBurz_rO.js";import"./VList-Bqf-FEKk.js";import"./border-5am16LL9.js";import"./variant-_rBHkymP.js";import"./VImg-l5EkgzGt.js";import"./VMenu-BrOJIzrE.js";import"./FSColor-Cq8YmRG7.js";import"./FSDialogSelectEntities-AKCUZpLm.js";import"./FSDialogSubmit-DOgewYGC.js";import"./FSDialog-zD9xVelr.js";import"./FSAutocompleteField-BijwgETZ.js";import"./FSSearchField-0fyPEmfD.js";import"./filter-DHS_4-1c.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
