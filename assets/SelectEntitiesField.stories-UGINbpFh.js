import{a as I,b as v}from"./properties-Bh9z9y1n.js";import{F}from"./FSEntityField-BfnEsfwl.js";import{F as o}from"./FSSelectEntitiesField-BkrcVwc4.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CfxGF3lD.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./FSCol-DTldi-Hq.js";import"./FSBaseField-CoM_WPvN.js";import"./FSSpan-DWR0FWec.js";import"./useSlots-CKYINoUb.js";import"./useRules-BXgbV_Io.js";import"./useColors-BPnqWDtq.js";import"./VInput-CJPu8h-W.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./index-BP3LWmJf.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./FSSelectField-BJFJOvxT.js";import"./FSDialogMenu-B8Rx70PO.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";import"./VDialog-WjMW5I7w.js";import"./VOverlay-BUBVTt7-.js";import"./easing-DY7PVvcf.js";import"./anchor-tFamw4V2.js";import"./lazy-B7DjjUrR.js";import"./router-CQxsOXnD.js";import"./scopeId-3nkrrvQP.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C-2l8wz5.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./FSSlideGroup-C7vwuNjw.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSButton-2cbrHP3b.js";import"./FSText-DmbNpsZA.js";import"./FSIcon-B99MOAiC.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-bvzmESIM.js";import"./group-Ccn3b0dJ.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./FSTextField-Bu1jQwms.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./rounded-C57XKifA.js";import"./index-eEZOnZF6.js";import"./FSCheckbox-C6AEqwzG.js";import"./VCheckboxBtn-CtxEOnNx.js";import"./VSelectionControl-BhqIkav0.js";import"./index-B_wRhrLL.js";import"./FSFadeOut-GmNMJsYw.js";import"./FSLoader-B1eMTG5o.js";import"./elevation-Bxu9WcxU.js";import"./FSRadio-CKKcTzzK.js";import"./VSelect-B0XHBCym.js";import"./VList-CyfPbjDy.js";import"./border-SOpmvUX3.js";import"./variant-Bdbixva5.js";import"./VImg-B0nrH3ec.js";import"./VMenu-DOjS2EKI.js";import"./FSColor-C9yQn3WY.js";import"./FSDialogSelectEntities-BbK20-of.js";import"./FSDialogSubmit-BkNzm9DT.js";import"./FSDialog-PgV8sxpo.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
