import{a as I,b as v}from"./properties-BMq2UD_t.js";import{F}from"./FSEntityField-BNxmqb26.js";import{F as o}from"./FSSelectEntitiesField-Dy9-Nls7.js";import{E as p}from"./applications-WAjZkOx7.js";import"./iframe-CHdT1Dsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSCol-TykoByYv.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useRules-BvobiXJL.js";import"./useColors-DcO9tLdB.js";import"./VInput-mSPIOScr.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./index-CBbud8R4.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./FSSelectField-BOh6OSVh.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSText-jkujOz3O.js";import"./FSIcon-CVpC2YIh.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSTextField-BMT2L2o3.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./rounded-CgkkBhiK.js";import"./index-BK0plS3N.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./FSColor-Bo29iXfY.js";import"./FSDialogSelectEntities-Dc7UjL9z.js";import"./FSDialogSubmit-yk6ySGMw.js";import"./FSDialog-DeIfO3QE.js";const Pt={title:"Core/Components/Entities/SelectEntitiesField",component:o,tags:["autodocs"],argTypes:{...v([F],o),...I(o)}},s={render:b=>({components:{FSSelectEntitiesField:o},setup(){return{args:b}},template:`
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
