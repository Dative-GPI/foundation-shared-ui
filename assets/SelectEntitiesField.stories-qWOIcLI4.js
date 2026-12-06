import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-D1sXlpj1.js";import{F as o}from"./FSSelectEntitiesField-BNOAoKm4.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-Duwswhw1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSCol-BiSBu27b.js";import"./FSBaseField-BIvkxBA2.js";import"./FSSpan-CqXvgxxs.js";import"./useSlots-vaak-Ik_.js";import"./useRules-CDOpGWQI.js";import"./useColors-DsH6avu4.js";import"./VInput-D4JaZ_2l.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./index-Cg95I4zE.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./FSSelectField-C4WO2wG6.js";import"./FSDialogMenu-pcvLyZOV.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./anchor-rHcz60c2.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./VDefaultsProvider-B4tgowIR.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSText-DXWjq02O.js";import"./FSIcon-BQceSjse.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-SuY598zY.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSToggleSet-8NnOeMxZ.js";import"./FSWrapGroup-CeDj17yL.js";import"./FSTextField-Bt1M9K3Q.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./rounded-DVdwWEfm.js";import"./index-BMb19Gtn.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSLoader-DqV7sbr1.js";import"./elevation-DG6H6SV0.js";import"./FSRadio-D4PCjjlv.js";import"./VSelect-CvZ0-Wyu.js";import"./VList-BDJkS8Ko.js";import"./border-CmqdsQQ4.js";import"./variant-DLNamOWj.js";import"./VImg-rfkyEeN7.js";import"./VMenu-BAiEAXQJ.js";import"./FSColor-ypuefL5T.js";import"./FSDialogSelectEntities-CHI3-7ws.js";import"./FSDialogSubmit-d5xbL-ni.js";import"./FSDialog-BXFsGoRS.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
