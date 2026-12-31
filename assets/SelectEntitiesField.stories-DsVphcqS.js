import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-Dlu644vO.js";import{F as o}from"./FSSelectEntitiesField-BaYR2p2E.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-Bla3ysyI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSCol-DWOHqMvw.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useRules-B2xozqXz.js";import"./useColors-CvWdWTD-.js";import"./VInput-ykbSfnxz.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./FSSelectField-B73vbmPd.js";import"./FSDialogMenu-Cbr__OGp.js";import"./FSCard-DXDTY8wP.js";import"./FSRouterLink-BV1bG_Nk.js";import"./VProgressCircular-BO2luBtg.js";import"./intersectionObserver-jrYND8Ec.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./easing-DY7PVvcf.js";import"./anchor-HyqRjU46.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BZ_eh2pD.js";import"./VDefaultsProvider-DThSxL_X.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSText-BSwaf2eJ.js";import"./FSIcon-BDu9pm0c.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BDtNOgzf.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./FSTextField-CeUTI5zm.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./rounded-BXn8TchD.js";import"./index-Dm-oDpf6.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./FSRadio-IMR9TUCU.js";import"./VSelect-Dip69I1T.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VMenu-CORnpgvo.js";import"./FSColor-r2-wxP_h.js";import"./FSDialogSelectEntities-Bt-ktR-y.js";import"./FSDialogSubmit-C74yNTzi.js";import"./FSDialog--zeUIcyl.js";const Pt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
