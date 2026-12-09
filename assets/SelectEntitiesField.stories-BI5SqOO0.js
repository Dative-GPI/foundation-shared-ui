import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-D_3808WU.js";import{F as o}from"./FSSelectEntitiesField-CEHCMsRa.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-YYPS-wX9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./FSCol-6ZnQ5Nna.js";import"./FSBaseField-DyliRPQz.js";import"./FSSpan-P1VVDxmF.js";import"./useSlots-CXGi5-BT.js";import"./useRules-FU8jjCOW.js";import"./useColors-Bp5teqI9.js";import"./VInput-ClyGyYdF.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./index-C-StIGJx.js";import"./transition-zQ425ypI.js";import"./density-CJI9eDgw.js";import"./FSSelectField-Dn_pO1OS.js";import"./FSDialogMenu-PAMMYnD4.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./VDialog-CNap3xvB.js";import"./VOverlay-SLH7PaqT.js";import"./easing-DY7PVvcf.js";import"./anchor-0sdB4fbN.js";import"./lazy-hh_SHvjk.js";import"./router-DpLTZfLb.js";import"./scopeId-BkKOIfh5.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D3cSt0On.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSText-DyAHu9ZO.js";import"./FSIcon-L7xyclwD.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSToggleSet-C-n3wDOM.js";import"./FSWrapGroup-DSPKyUYq.js";import"./FSTextField-BJ2yJvo3.js";import"./VTextField-C0T9Y9yl.js";import"./VField-Cv8QMa1C.js";import"./VLabel-DfLRbPfk.js";import"./loader-eTP3Sk_s.js";import"./VProgressLinear-dWLqZRoJ.js";import"./rounded-CqJzQq8w.js";import"./index-LqNL-8N0.js";import"./FSCheckbox-DYrBPLe7.js";import"./VCheckboxBtn-Djif_M78.js";import"./VSelectionControl-B7jD6uXJ.js";import"./index-CIX_40UB.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSLoader-BORkIKyP.js";import"./elevation-liCdYPpd.js";import"./FSRadio-DPQqtpKB.js";import"./VSelect-BLGN-ryE.js";import"./VList-B6xhISWx.js";import"./border-PFnq0NGN.js";import"./variant-lvU1d9u-.js";import"./VImg-DWFuitYq.js";import"./VMenu-CuY68KrB.js";import"./FSColor-DW080F96.js";import"./FSDialogSelectEntities-CqBz1WaE.js";import"./FSDialogSubmit-cc4I0WvT.js";import"./FSDialog-Dtsn__8k.js";const Nt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
