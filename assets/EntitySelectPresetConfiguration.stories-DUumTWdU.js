import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-Di_CdLdX.js";import{F as E}from"./FSSelectEntitiesField-D_Xbxbxh.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bci9LQ4W.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DeaiQBD7.js";import{s as a}from"./settings.mock-mDe9s3Rf.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cp8O4g9-.js";import"./useBreakpoints-6tUIJjJR.js";import"./useSlots-CjW_5Cz9.js";import"./FSCol-CBBt1YBe.js";import"./css-A97KoUEy.js";import"./FSRow-DM2IM-Hj.js";import"./useColors-BNi1wxOe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./index-gJ20pEED.js";import"./VDefaultsProvider-5t0ixeJt.js";import"./VInput-A5Fv9amJ.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./transition-D10ufFqv.js";import"./density-CZHwXjVL.js";import"./VSelectionControl-DO2DSXVc.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./intersectionObserver-DX81dqJW.js";import"./anchor-CyDNMOHR.js";import"./rounded-Cvb6P2KU.js";import"./VProgressCircular-CtxYPqn-.js";import"./FSEntityField-A6tOJODt.js";import"./FSBaseField-CStME5XA.js";import"./FSSelectField-B3gvBWP1.js";import"./FSDialogMenu-u4kPDm1W.js";import"./FSCard-Ddd0yIaT.js";import"./FSRouterLink-BG_A7DIL.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./easing-DY7PVvcf.js";import"./lazy-CcKdUnD5.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BPKwZFaQ.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./FSButton-CLru_L5p.js";import"./FSText-D0dKs_t9.js";import"./FSIcon-isME0-an.js";import"./VSlideGroup-DzDDalKl.js";import"./group-vCi1fCL6.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./FSTextField-D3vmmlPh.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./index-XlQsFLJ6.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./FSColor-BKt3asml.js";import"./FSDialogSelectEntities-CIInoc7J.js";import"./FSDialogSubmit-CQ1mESUy.js";import"./FSDialog-DuCDPz6M.js";import"./FSAutocompleteField-ew6PY6s2.js";import"./FSSearchField-lme8CPHi.js";import"./filter-BOZcc_uL.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
