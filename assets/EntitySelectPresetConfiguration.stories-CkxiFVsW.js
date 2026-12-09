import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-zDEJlYmV.js";import{F as E}from"./FSSelectEntitiesField-CEHCMsRa.js";import{F as P}from"./FSSelectDashboardEntityPreset-DpaghwRq.js";import{F as r}from"./FSEntitySelectPresetConfiguration-B3bMDAH4.js";import{s as a}from"./settings.mock-d7ca69SR.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-P1VVDxmF.js";import"./useBreakpoints-CHtCcuGl.js";import"./useSlots-CXGi5-BT.js";import"./FSCol-6ZnQ5Nna.js";import"./css-Ct5Cx4CD.js";import"./FSRow-YYPS-wX9.js";import"./useColors-Bp5teqI9.js";import"./useRules-FU8jjCOW.js";import"./attrs-MHE5gvkP.js";import"./index-C-StIGJx.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./VInput-ClyGyYdF.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./intersectionObserver-BGzEi87u.js";import"./anchor-0sdB4fbN.js";import"./rounded-CqJzQq8w.js";import"./VProgressCircular-CEAjdkQu.js";import"./FSEntityField-D_3808WU.js";import"./FSBaseField-DyliRPQz.js";import"./FSSelectField-Dn_pO1OS.js";import"./FSDialogMenu-PAMMYnD4.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./easing-DY7PVvcf.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D3cSt0On.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSText-DyAHu9ZO.js";import"./FSIcon-L7xyclwD.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSTextField-BJ2yJvo3.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./index-LqNL-8N0.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./FSColor-DW080F96.js";import"./FSDialogSelectEntities-CqBz1WaE.js";import"./FSDialogSubmit-cc4I0WvT.js";import"./FSDialog-Dtsn__8k.js";import"./FSAutocompleteField-D2_WhWM7.js";import"./FSSearchField-qvjVInh3.js";import"./props-CkbQL5BV.js";import"./filter-B0yeQYV1.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
