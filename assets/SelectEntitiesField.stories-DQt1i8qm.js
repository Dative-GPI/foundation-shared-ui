import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-C8AkTTwX.js";import{F as o}from"./FSSelectEntitiesField-OSDUwuyK.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-CKilQI4c.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DCBHNBHG.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./FSCol-CZSh5uzs.js";import"./FSBaseField-yFApXu8A.js";import"./FSSpan-Cua4FIjD.js";import"./useSlots-D1QMvMfv.js";import"./useRules-D-fbIG61.js";import"./useColors-CFEi0U2U.js";import"./VInput-DvrF___V.js";import"./VIcon-D87a05-2.js";import"./color-BRfzNRlU.js";import"./size-DO0hS7yA.js";import"./index-BRZHt_Jf.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./FSSelectField-CeRK9hYM.js";import"./FSDialogMenu-C17A0evB.js";import"./FSCard-CRAiuq5y.js";import"./FSRouterLink-Cdem03Sr.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./VDialog-DtFNQzF4.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./anchor-iU8-btvJ.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSText-CIoynTuL.js";import"./FSIcon-BRKRp60x.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DBM_t-_x.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSToggleSet-DeL0hF7H.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSTextField-DILkgZzN.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./rounded-BtzQ90Ch.js";import"./index-gWD5sSY8.js";import"./FSCheckbox-DYsg6zRO.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSLoader-CmsDb6Yu.js";import"./elevation-C_WM1T65.js";import"./FSRadio-CtbCitVH.js";import"./VSelect-CZtPld8N.js";import"./VList-bkjbazOO.js";import"./border-CeE1D1f8.js";import"./variant-rBWI3Fdk.js";import"./VImg-Bt9np9iF.js";import"./VMenu-CYj1x3sQ.js";import"./FSColor-DYPUd49V.js";import"./FSDialogSelectEntities-PbUCumVX.js";import"./FSDialogSubmit-CjdCl9lk.js";import"./FSDialog-C75kb6XS.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
      <FSSelectEntitiesField
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:[]}},e={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:["1","2","3"]}},i={...s,args:{label:"Single entity",entityType:p.Device,entitiesIds:["1"],singleEntity:!0}},r={...s,args:{label:"Entities settings",entityType:p.Group,entitiesIds:[]}},Pt=["Default","WithSelection","SingleEntity","Groups"];var n,m,a;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(a=(m=t.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};var c,y,l;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Device,
    entitiesIds: ['1', '2', '3'],
  },
}`,...(l=(y=e.parameters)==null?void 0:y.docs)==null?void 0:l.source}}};var d,g,u;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Single entity',
    entityType: EntityType.Device,
    entitiesIds: ['1'],
    singleEntity: true,
  },
}`,...(u=(g=i.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var E,S,T;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: 'Entities settings',
    entityType: EntityType.Group,
    entitiesIds: [],
  },
}`,...(T=(S=r.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};export{t as Default,r as Groups,i as SingleEntity,e as WithSelection,Pt as __namedExportsOrder,Nt as default};
