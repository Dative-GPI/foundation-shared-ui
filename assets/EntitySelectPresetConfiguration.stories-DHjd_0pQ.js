import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-tm_kxAcM.js";import{F as E}from"./FSSelectEntitiesField-BTaedx7y.js";import{F as P}from"./FSSelectDashboardEntityPreset-DnNyx8xn.js";import{F as r}from"./FSEntitySelectPresetConfiguration-C8GDh6BT.js";import{s as a}from"./settings.mock-Ba3AksgM.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BLABslcA.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C-67PSUF.js";import"./useBreakpoints-DEKJD3yG.js";import"./useSlots-o1z9LVjW.js";import"./FSCol-DiPaTAkA.js";import"./css-BShYoEb2.js";import"./FSRow-BXWANU1p.js";import"./useColors-B_RR8NxV.js";import"./useRules-u74hfuQ2.js";import"./attrs-MHE5gvkP.js";import"./index-bkX_RLxa.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./VInput-L9ZyA0n9.js";import"./VIcon-GTk-gYnb.js";import"./color-B0QKD4bL.js";import"./size-NJfOwu-k.js";import"./transition-CNQ9Vglj.js";import"./density-C8-U44e3.js";import"./VSelectionControl-CvhkjUWg.js";import"./index-ImEa95Qn.js";import"./VLabel-LUv6YQrx.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./intersectionObserver-BeJaePnW.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./VProgressCircular-CxhHH9LR.js";import"./FSEntityField-CNGPwh6M.js";import"./FSBaseField-SWgEGULj.js";import"./FSSelectField-Uv0nZNTo.js";import"./FSDialogMenu-BfATSDMR.js";import"./FSCard-CHBr1EHn.js";import"./FSRouterLink-BNi9GFNO.js";import"./VDialog-CJ1Z_uhJ.js";import"./VOverlay-C9CczUmX.js";import"./easing-DY7PVvcf.js";import"./lazy-CyIZ6XPL.js";import"./router-jS55-256.js";import"./scopeId-IvSaPffR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-xNw52-a2.js";import"./FSSlideGroup-BG_ScbV-.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./FSButton-lJqBl8o6.js";import"./FSText-D647Is6L.js";import"./FSIcon-DohsfEt7.js";import"./VSlideGroup-CvefnJKy.js";import"./group-CUNb5ZcD.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./FSToggleSet-bIgrgM2V.js";import"./FSWrapGroup-BvDeMeo5.js";import"./FSTextField-Cm5COgPR.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./index-CBT8kLnQ.js";import"./FSCheckbox-Cq08HnBr.js";import"./VCheckboxBtn-H3vzT63d.js";import"./FSFadeOut-B7T5XVc4.js";import"./FSLoader-BTkQBooF.js";import"./elevation-B8Ao1zoo.js";import"./FSRadio-B7J0k5hz.js";import"./VSelect-N1VbybhH.js";import"./VList-Bj1kea6z.js";import"./border-MkgD_E7k.js";import"./variant-Ckpdt4t8.js";import"./VImg-Gu8ZvylG.js";import"./VMenu-CkaaqDbL.js";import"./FSColor-BRt2A7cj.js";import"./FSDialogSelectEntities-BtcXBn0E.js";import"./FSDialogSubmit-DwLquZbx.js";import"./FSDialog-Cw_rGJtE.js";import"./FSAutocompleteField-Bc-epqGr.js";import"./FSSearchField-BQfvw5o0.js";import"./filter-C-hSXmXo.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
