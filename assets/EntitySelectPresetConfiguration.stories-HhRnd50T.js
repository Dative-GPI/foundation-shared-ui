import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-C1NweW0V.js";import{F as E}from"./FSSelectEntitiesField-Dt0Il4kK.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bbzy_k9Q.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BA7jn8HF.js";import{s as a}from"./settings.mock-BRChd1Jb.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-NOOuIVJP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-D97HOzGb.js";import"./useBreakpoints-CfpCe0NK.js";import"./useSlots-CU67mdLL.js";import"./FSCol-DTvp4F8g.js";import"./css-D9NnPETD.js";import"./FSRow-CSBPuudd.js";import"./useColors-C6HoPENk.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./index-BS_pflUw.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./VInput-BxhlSq6N.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./transition-CbLADWSe.js";import"./density-Df1sjp5q.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./VLabel-DJLauuIs.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./intersectionObserver-B0YJ_XsX.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./VProgressCircular-DqV_n_Pr.js";import"./FSEntityField-C7XZfF0_.js";import"./FSBaseField-BkOwd1uu.js";import"./FSSelectField-CHh760QF.js";import"./FSDialogMenu-DToSUKZ3.js";import"./FSCard-GHn5GFDo.js";import"./FSRouterLink-DTf7F-eB.js";import"./VDialog-t_d4cKGZ.js";import"./VOverlay-D-zfc0yy.js";import"./easing-DY7PVvcf.js";import"./lazy-gPqAm9q-.js";import"./router-rhnz5ukw.js";import"./scopeId-D4Vcdz7m.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DiV9jh_6.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSText-CCa8W54v.js";import"./FSIcon-DFcSGj-g.js";import"./VSlideGroup-DTDrPNIu.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./FSTextField-yxpzpg68.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./index-Cf2gz_yp.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./FSFadeOut-DshEFHmU.js";import"./FSLoader-DzclIPYn.js";import"./elevation-BvLzn9hC.js";import"./FSRadio-B90MuacX.js";import"./VSelect-DYKgTZuz.js";import"./VList-DXMgK-VI.js";import"./border-Ku6wUD3-.js";import"./variant-DUzHwkW3.js";import"./VImg-cYISC_l7.js";import"./VMenu-BjaxdD8N.js";import"./FSColor-Bmq-WNIz.js";import"./FSDialogSelectEntities-BaLDO4zB.js";import"./FSDialogSubmit-DFOizBrM.js";import"./FSDialog-KkDfE5Pr.js";import"./FSAutocompleteField-BeXI3fjO.js";import"./FSSearchField-BGaEikK2.js";import"./props-CkbQL5BV.js";import"./filter-BQIl1Z2f.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
