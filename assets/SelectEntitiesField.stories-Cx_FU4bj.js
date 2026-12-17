import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-Oqpqg-0S.js";import{F as o}from"./FSSelectEntitiesField-D7lSThO9.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSCol-BoTXoxNu.js";import"./FSBaseField-Cjj2sVJl.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useRules-7d5QhEFm.js";import"./useColors-mqfpXsmO.js";import"./VInput-ACMQU6yY.js";import"./VIcon-B_ynWHT8.js";import"./color-CYSonI7u.js";import"./size-BlSHxfGZ.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./density-BAC7rnVs.js";import"./FSSelectField-W2QKME_e.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./anchor-B_aSHcVB.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./VDefaultsProvider-D_tJYghF.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSText-BKQzWpfn.js";import"./FSIcon-fd8zgc1y.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-U0HgitXK.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./FSTextField-giR4Iv0n.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./VLabel-DmK8_2Sf.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./VSelect-oM4U-foj.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./FSColor-CZzDo4nn.js";import"./FSDialogSelectEntities-CiGd3FSB.js";import"./FSDialogSubmit-CbpRJl5n.js";import"./FSDialog-BuS3EBW6.js";const Pt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
      <FSSelectEntitiesField
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:[]}},e={...s,args:{label:"Entities settings",entityType:p.Device,entitiesIds:["1","2","3"]}},i={...s,args:{label:"Single entity",entityType:p.Device,entitiesIds:["1"],singleEntity:!0}},r={...s,args:{label:"Entities settings",entityType:p.Group,entitiesIds:[]}},Qt=["Default","WithSelection","SingleEntity","Groups"];var n,m,a;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entities settings",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(a=(m=t.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};var c,y,l;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entities settings",
    entityType: EntityType.Device,
    entitiesIds: ["1", "2", "3"],
  },
}`,...(l=(y=e.parameters)==null?void 0:y.docs)==null?void 0:l.source}}};var d,g,u;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Single entity",
    entityType: EntityType.Device,
    entitiesIds: ["1"],
    singleEntity: true,
  },
}`,...(u=(g=i.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var E,S,T;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    label: "Entities settings",
    entityType: EntityType.Group,
    entitiesIds: [],
  },
}`,...(T=(S=r.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};export{t as Default,r as Groups,i as SingleEntity,e as WithSelection,Qt as __namedExportsOrder,Pt as default};
