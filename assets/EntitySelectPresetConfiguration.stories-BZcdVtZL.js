import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-pqYz_So7.js";import{F as E}from"./FSSelectEntitiesField-DRhIrImy.js";import{F as P}from"./FSSelectDashboardEntityPreset-jozCbnq-.js";import{F as r}from"./FSEntitySelectPresetConfiguration-DXpVdiHe.js";import{s as a}from"./settings.mock-D_WoznUU.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BEjr9Jrn.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-bth_NFrE.js";import"./useBreakpoints-B1Speyhg.js";import"./useSlots-CjlgMs9k.js";import"./FSCol-MXFGcN6y.js";import"./css-9XU4WNqn.js";import"./FSRow-CidnvX9G.js";import"./useColors-DF2cp--9.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./index-DjJH9mRB.js";import"./VDefaultsProvider-CrejH4xE.js";import"./VInput-CUHRP9Kg.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./transition-D5tC_p1s.js";import"./density-B6Tx7dh6.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./VLabel-zgAdmLbW.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./intersectionObserver-ChXYUXMg.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./VProgressCircular-CjyVkpo2.js";import"./FSEntityField-CHzFD3m1.js";import"./FSBaseField-D1HAAoFt.js";import"./FSSelectField-woh5MoT-.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./FSCard-BqR5Ikmn.js";import"./FSRouterLink-BHz7LGRE.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSText-Dbmnhgod.js";import"./FSIcon-CsSYTmlT.js";import"./VSlideGroup-CnRGMFk-.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSTextField-DMUzqt8O.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./index-IKzGsZbb.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./elevation-EwNqkIlJ.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";import"./FSColor-BnWwaaaf.js";import"./FSDialogSelectEntities-DK2ukgO2.js";import"./FSDialogSubmit-Bd9ovCoc.js";import"./FSDialog-DBKOmhh6.js";import"./FSAutocompleteField-CIToxo8f.js";import"./FSSearchField-D0cvsTY4.js";import"./filter-DSaED21p.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
