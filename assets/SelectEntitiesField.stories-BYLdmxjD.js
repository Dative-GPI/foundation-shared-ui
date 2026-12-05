import{a as I,b as v}from"./properties-Qw-O9fbT.js";import{F}from"./FSEntityField-CgsEmdLO.js";import{F as o}from"./FSSelectEntitiesField-DUJbHZSW.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CiLrY2wG.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./FSCol-BvyOe-yP.js";import"./FSBaseField-C6KCvYAE.js";import"./FSSpan-CziVWfZl.js";import"./useSlots-CRV3_pPB.js";import"./useColors-B6TlYfGH.js";import"./FSSelectField-CVMpxGxo.js";import"./FSDialogMenu-C_Elt5xH.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VProgressCircular-DlpKDaJe.js";import"./color-CUj4VDfd.js";import"./intersectionObserver-A8LIiICj.js";import"./size-CamllrmH.js";import"./VDialog-R83M-T6D.js";import"./VOverlay-BBqEdeCf.js";import"./easing-DY7PVvcf.js";import"./anchor-Cbs8B6hd.js";import"./lazy-mnF_dDUX.js";import"./router-DSFsmOgy.js";import"./scopeId-DgEbyaWM.js";import"./transition-ConSulZV.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BTiTQNJF.js";import"./VDefaultsProvider-DLTru_BU.js";import"./FSSlideGroup-BKLEguuS.js";import"./FSButtonNextIcon-Cz1TexF9.js";import"./FSButton-n08zyHoS.js";import"./FSText-Cn0lP3yO.js";import"./FSIcon-DKZEoRu2.js";import"./VIcon-D-RiFyjn.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSToggleSet-D9oHNVz-.js";import"./FSWrapGroup-C9vVX5iy.js";import"./VInput-CI6pL4Fs.js";import"./density--4t82qc_.js";import"./FSTextField-BUn0FN5x.js";import"./useRules-BufYHsl4.js";import"./VTextField-DF05eOPi.js";import"./VField-0WP9AGOJ.js";import"./VLabel-DfuMeJEv.js";import"./loader-QrjOrM-r.js";import"./VProgressLinear-B90HPMf_.js";import"./rounded-CmagqhO7.js";import"./index-8DiCeQLw.js";import"./FSCheckbox-BcPMfl2P.js";import"./VCheckboxBtn-y5RZWRNz.js";import"./VSelectionControl-NXY81Iaz.js";import"./index-DMotR1rk.js";import"./FSFadeOut-DL-LxH1P.js";import"./FSLoader-XUGGupGj.js";import"./elevation-BvmG6Eal.js";import"./FSRadio-DJ65oDhX.js";import"./VSelect-CCRgCEhb.js";import"./VList-mskF_hoM.js";import"./border-EFjuCKA6.js";import"./variant-B2xcEujI.js";import"./VImg-BaDURwT1.js";import"./VMenu-CGScAQoy.js";import"./FSColor-CdKRXo9v.js";import"./FSDialogSelectEntities-NkqU1LLz.js";import"./FSDialogSubmit-B8RWdxuq.js";import"./FSDialog-BFISUG8i.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
