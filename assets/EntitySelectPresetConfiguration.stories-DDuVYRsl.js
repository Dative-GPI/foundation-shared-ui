import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-CSfzCe55.js";import{F as E}from"./FSSelectEntitiesField-CWY8jHh9.js";import{F as P}from"./FSSelectDashboardEntityPreset-DmlPNYj2.js";import{F as r}from"./FSEntitySelectPresetConfiguration-B-t9gU9l.js";import{s as a}from"./settings.mock-P-3vk2CX.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Bao-OUmR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CTB0u2bP.js";import"./useBreakpoints-DDDHtjoh.js";import"./useSlots-CUugBx_z.js";import"./FSCol-SbtrZ6o0.js";import"./css-DKar_vS8.js";import"./FSRow-CuOoJEzT.js";import"./useColors-Cp5QIfjM.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./index-DQ9etba8.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./VInput-Cw97jCaM.js";import"./VIcon-Cn-eaUuZ.js";import"./color-DI0vkQ8V.js";import"./size-C7C4LaU-.js";import"./transition-Fuy7__FD.js";import"./density-CN0LT2zM.js";import"./VSelectionControl-In0ShSlr.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./intersectionObserver-DGaMNDBi.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./VProgressCircular-Chfbgu5C.js";import"./FSEntityField-vuNJqUQ0.js";import"./FSBaseField-BbSOz2li.js";import"./FSSelectField-ByJAks0D.js";import"./FSDialogMenu-BIBlUUJt.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./VDialog-jBjntKK6.js";import"./VOverlay-EP7_lMHl.js";import"./easing-DY7PVvcf.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-jYHnbbcQ.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./FSButton-3JpaznIr.js";import"./FSText-CukNoJWl.js";import"./FSIcon-DqizC1PF.js";import"./VSlideGroup-2i2Y0TrG.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSToggleSet-ChqoEKo4.js";import"./FSWrapGroup-hHTYSIZN.js";import"./FSTextField-BZNWBAs9.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./index-BZl4WbYa.js";import"./FSCheckbox-YC3wt3U4.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./FSRadio-aqFTgMzL.js";import"./VSelect-BTAfT0ys.js";import"./VList-C3i2hOlZ.js";import"./border-DA_O84aK.js";import"./variant-B5ExPrKg.js";import"./VImg-CQioRkJR.js";import"./VMenu-DVhGAwnD.js";import"./FSColor-BXYY0D4t.js";import"./FSDialogSelectEntities-BuhMUdsH.js";import"./FSDialogSubmit-Dz9q0deS.js";import"./FSDialog-Dfk9eg7w.js";import"./FSAutocompleteField-BzzCoNVh.js";import"./FSSearchField-65xHPwn8.js";import"./props-CkbQL5BV.js";import"./filter-Bpso-QQ9.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
