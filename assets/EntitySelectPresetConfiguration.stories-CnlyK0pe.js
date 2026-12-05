import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-mAluMqPT.js";import{F as E}from"./FSSelectEntitiesField-BxeTpQKI.js";import{F as P}from"./FSSelectDashboardEntityPreset-BaBzhzXu.js";import{F as r}from"./FSEntitySelectPresetConfiguration-vnsjSQ0E.js";import{s as a}from"./settings.mock-zvPxx_1a.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BjKqRKjf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CptWd6s3.js";import"./useBreakpoints-DAjHR5jx.js";import"./useSlots-_VsQYTYt.js";import"./FSCol-CCdNWctZ.js";import"./css-CxSVYPaV.js";import"./FSRow-db5Savue.js";import"./useColors-8Q79w0Aq.js";import"./useRules-DJ48aKeo.js";import"./attrs-MHE5gvkP.js";import"./index-DLxzKD-b.js";import"./VDefaultsProvider-p-48zu_S.js";import"./VInput-CHGPHqv7.js";import"./VIcon-BFBF-o8D.js";import"./color-DQV-D7Li.js";import"./size-Dz1OuoDj.js";import"./transition-DYJ_HvHG.js";import"./density-DFlYXXFG.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./VLabel-CFp-shOv.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./intersectionObserver-CnXGshdi.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./VProgressCircular-BM9FaBBs.js";import"./FSEntityField-BQ2q8BNX.js";import"./FSBaseField-DhCOOgo7.js";import"./FSSelectField-FLZbni0Y.js";import"./FSDialogMenu-0RgV_d43.js";import"./FSCard-QsgI82m7.js";import"./FSRouterLink-DR1lI0mp.js";import"./VDialog-BLv1Vj66.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSText-59EQn7HA.js";import"./FSIcon-DiTzNv1a.js";import"./VSlideGroup-gFlpt_9Z.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSToggleSet-OnPsv24d.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSTextField-pnRmGB5F.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./index-Dx9YzAaq.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSLoader-DTUki_Gf.js";import"./elevation-hXkfG4lr.js";import"./FSRadio-aKFkhZan.js";import"./VSelect-5dwQB3qd.js";import"./VList-BbIEK9ZW.js";import"./border-DpMXtjfv.js";import"./variant-KYUdknnb.js";import"./VImg-C0lXfi3g.js";import"./VMenu-DdrBH4Pw.js";import"./FSColor-BueGvVi8.js";import"./FSDialogSelectEntities-BP82cfIl.js";import"./FSDialogSubmit-BiOBXk9O.js";import"./FSDialog-CILIKuF_.js";import"./FSAutocompleteField-B3KOdSOy.js";import"./FSSearchField-BSh1OvWk.js";import"./props-CkbQL5BV.js";import"./filter-B9bwBNhR.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Rt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Rt as __namedExportsOrder,Qt as default};
