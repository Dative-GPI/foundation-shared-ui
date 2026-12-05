import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DqV1bcpT.js";import{F as E}from"./FSSelectEntitiesField-DZxYi81j.js";import{F as P}from"./FSSelectDashboardEntityPreset-CNQI1nr8.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BWJNH3zj.js";import{s as a}from"./settings.mock-Cib10lTh.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-ExwPJFd7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DbrC5Ip0.js";import"./useBreakpoints-Doc62VyH.js";import"./useSlots-fL82tTrx.js";import"./FSCol-OvhJ4lbn.js";import"./css-B2WhetwD.js";import"./FSRow-BDUIMMGj.js";import"./useColors-Chewymdx.js";import"./useRules-C2TFlXxS.js";import"./attrs-MHE5gvkP.js";import"./index-2AM6l_Cl.js";import"./VDefaultsProvider-FPpERqd3.js";import"./VInput-BlUYXqLm.js";import"./VIcon-CxQ2aFm1.js";import"./color-BTrFAm3n.js";import"./size-Cb5ANOj1.js";import"./transition-1lzuOnyA.js";import"./density-U1A_NptW.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./VLabel-WTQkzZ0o.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./intersectionObserver-CkC2d8G6.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./VProgressCircular-B7p8wHzs.js";import"./FSEntityField-WpCVQ8aJ.js";import"./FSBaseField-CVvc-bdr.js";import"./FSSelectField-DZvqv2JA.js";import"./FSDialogMenu-CnwfhcFI.js";import"./FSCard-Bl0ku44n.js";import"./FSRouterLink-BeiiLHHl.js";import"./VDialog-DIhpYXl_.js";import"./VOverlay--zt9pzRu.js";import"./easing-DY7PVvcf.js";import"./lazy-D17r2uDX.js";import"./router-DJoTXiF7.js";import"./scopeId-w18mlMsq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DrmTGRWT.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSText-XDVhCmI3.js";import"./FSIcon-DO5Y-l8O.js";import"./VSlideGroup-BY65HxHy.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSToggleSet-BQ4rKeVN.js";import"./FSWrapGroup-CD7tLTIw.js";import"./FSTextField-YHYXlvvx.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./index-BbazAI_w.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSLoader-2kEgpA0f.js";import"./elevation-Cr9IrqMl.js";import"./FSRadio-DN_vwAWj.js";import"./VSelect-CDCnz6jz.js";import"./VList-aC76crJG.js";import"./border-D3tAwtOc.js";import"./variant-DqoLRABs.js";import"./VImg-BIfO0Exd.js";import"./VMenu-DpG4wFM-.js";import"./FSColor-GMV4wD8s.js";import"./FSDialogSelectEntities-DvuOzKr7.js";import"./FSDialogSubmit-ZCNgVJjP.js";import"./FSDialog-BJRpr8az.js";import"./FSAutocompleteField-C1XS07ld.js";import"./FSSearchField-CC6iJC7p.js";import"./filter-GkEHI6CL.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
