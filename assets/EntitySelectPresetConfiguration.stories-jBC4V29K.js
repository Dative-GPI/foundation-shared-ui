import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-SxNssaIe.js";import{F as E}from"./FSSelectEntitiesField-CvwTvxID.js";import{F as P}from"./FSSelectDashboardEntityPreset-DMGP_Tvh.js";import{F as r}from"./FSEntitySelectPresetConfiguration-BGMW5yhy.js";import{s as a}from"./settings.mock-QzL-zAnl.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-KZFTAGMf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CIM7kD4T.js";import"./useBreakpoints-7nK3XIqQ.js";import"./useSlots-qGqrcwWi.js";import"./FSCol-CzZjqlUv.js";import"./css-CVvFac3y.js";import"./FSRow-DVcnl2k7.js";import"./useColors-C8eBSsqS.js";import"./useRules-Bp52OV5s.js";import"./attrs-MHE5gvkP.js";import"./index-CVbvLUfJ.js";import"./VDefaultsProvider-BXfKN_KU.js";import"./VInput-CTdXMZc1.js";import"./VIcon-Bwb25Jjs.js";import"./color-DmKNYxq8.js";import"./size-B6BMzTEx.js";import"./transition-C2AracA3.js";import"./density-DV2rsm8C.js";import"./VSelectionControl-DYsalvHI.js";import"./index-BPAdyE_c.js";import"./VLabel-CIXHvRK9.js";import"./loader-BCF-m7Dd.js";import"./VProgressLinear-Caa_JSHX.js";import"./intersectionObserver-syuOUpaR.js";import"./anchor-D_5xqt-F.js";import"./rounded-Cr2z7dM5.js";import"./VProgressCircular-29htHq2y.js";import"./FSEntityField-C-h5sizi.js";import"./FSBaseField-De38zAqj.js";import"./FSSelectField-DL7QFBeE.js";import"./FSDialogMenu-C6u2qmbn.js";import"./FSCard-LqSVA9TF.js";import"./FSRouterLink--h6V-zAw.js";import"./VDialog-C1LRsFjC.js";import"./VOverlay-Dkr046e6.js";import"./easing-DY7PVvcf.js";import"./lazy-BM0yE3kK.js";import"./router-CKNo5HS_.js";import"./scopeId-DdUs0EoG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DFxnxWDO.js";import"./FSSlideGroup-DAIxHd9P.js";import"./FSButtonNextIcon-CjL6B8DF.js";import"./FSButton-CMhSTukt.js";import"./FSText-Ca9jLGbY.js";import"./FSIcon-BLA9u7Nx.js";import"./VSlideGroup-CrRcS0dW.js";import"./group-BkbS6jLU.js";import"./VSlideGroupItem-BCjw-BMt.js";import"./FSToggleSet-Cq4djG_w.js";import"./FSWrapGroup-WpMiwScQ.js";import"./FSTextField-CU3c0uHo.js";import"./VTextField-CI-TxZ6q.js";import"./VField-D4AzXiEy.js";import"./index-D7lp_nxB.js";import"./FSCheckbox-DDyIluf4.js";import"./VCheckboxBtn-BGSriAHp.js";import"./FSFadeOut-BD6t33PG.js";import"./FSLoader-DhPVywrd.js";import"./elevation-CnLPtxZh.js";import"./FSRadio-BKNXvH9G.js";import"./VSelect-Be5VttC5.js";import"./VList-DkWYCSoE.js";import"./border-C461qkgJ.js";import"./variant-DTSXvY1x.js";import"./VImg-4Iou7Fyq.js";import"./VMenu-DuByQwcd.js";import"./FSColor-dUCDqKYF.js";import"./FSDialogSelectEntities-DpN_xvsI.js";import"./FSDialogSubmit-BR-bXuIe.js";import"./FSDialog-1WwFoNBh.js";import"./FSAutocompleteField-8kS7j_qu.js";import"./FSSearchField-CMrgTVwj.js";import"./filter-RQCjAY0M.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
