import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-m5LkJge-.js";import{F as E}from"./FSSelectEntitiesField-DGuF70nd.js";import{F as P}from"./FSSelectDashboardEntityPreset-CRakOIR9.js";import{F as r}from"./FSEntitySelectPresetConfiguration-B3zzjh52.js";import{s as a}from"./settings.mock-DoFI0ecQ.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CZvzSczF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DFQUkiZb.js";import"./useBreakpoints-BcnbFaOV.js";import"./useSlots-BZcqdxTB.js";import"./FSCol-CLCV9I-L.js";import"./css-Cv83MFiy.js";import"./FSRow-BiHuUjTd.js";import"./useColors-DzcpmsPr.js";import"./useRules-BpTpQiaU.js";import"./attrs-MHE5gvkP.js";import"./index-mr02Il3N.js";import"./VDefaultsProvider-CL09IEWS.js";import"./VInput-BmH2EQHT.js";import"./VIcon-5EbARBDh.js";import"./color-GuHiTvfA.js";import"./size-C6G_bHus.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./intersectionObserver-DO2P_26e.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./VProgressCircular-D893EAKF.js";import"./FSEntityField-D3umUlFE.js";import"./FSBaseField-DIOmbNTi.js";import"./FSSelectField-CmvKSsRO.js";import"./FSDialogMenu-CViPUcNY.js";import"./FSCard-DnwUEORs.js";import"./FSRouterLink-BnqjnATq.js";import"./VDialog-BcslSSwD.js";import"./VOverlay-BX4pko_g.js";import"./easing-DY7PVvcf.js";import"./lazy-sZCbLjvk.js";import"./router-Ds44hXap.js";import"./scopeId-DpJUrhj3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CWOoxflm.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSButton-gCJcwfeu.js";import"./FSText-B-7ceX49.js";import"./FSIcon-ohhqx6-S.js";import"./VSlideGroup-BYECd1WJ.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSToggleSet-C6yTfCE-.js";import"./FSWrapGroup-C5aR7yHC.js";import"./FSTextField-C2_GoINw.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./index-Bfo5ZDnN.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./FSFadeOut-C99ml-C2.js";import"./FSLoader-D0ChSUP8.js";import"./elevation-BYBJa_Vl.js";import"./FSRadio-tdQrG-9Q.js";import"./VSelect-Bg8fPIUz.js";import"./VList-CMDr74ac.js";import"./border-D4EBdGBo.js";import"./variant-BeoxDPGN.js";import"./VImg-COb_6i_p.js";import"./VMenu-CbGVBOPp.js";import"./FSColor-BxpviI_l.js";import"./FSDialogSelectEntities-CNMmjwpP.js";import"./FSDialogSubmit-U8bIORBc.js";import"./FSDialog-Bs5-n8Ko.js";import"./FSAutocompleteField-BA8w8VGL.js";import"./FSSearchField-DRvyaJde.js";import"./props-CkbQL5BV.js";import"./filter-DTIW8oWr.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
