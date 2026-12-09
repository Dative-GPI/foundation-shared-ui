import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-CjShljc7.js";import{F as E}from"./FSSelectEntitiesField-B6ZsMrcR.js";import{F as P}from"./FSSelectDashboardEntityPreset-BZ_peuEh.js";import{F as r}from"./FSEntitySelectPresetConfiguration-HiJt3Ctj.js";import{s as a}from"./settings.mock-Cu67drs5.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CpDIKE2Z.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BxheYAw6.js";import"./useBreakpoints-DKl2tYbW.js";import"./useSlots-DX8zQT0g.js";import"./FSCol-DM-J39u1.js";import"./css-jWT5Crki.js";import"./FSRow-D5S1YHua.js";import"./useColors-XCLOboem.js";import"./useRules-Br0PdBxG.js";import"./attrs-MHE5gvkP.js";import"./index-DKawZ-AP.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./VInput-DIv0MFvC.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./intersectionObserver-CXRPiDim.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./VProgressCircular-C-2cwn3Q.js";import"./FSEntityField-CDHRu-fg.js";import"./FSBaseField-BBLEgP6r.js";import"./FSSelectField-D99HLFPL.js";import"./FSDialogMenu-TnD9Fu3j.js";import"./FSCard-Ds5lcq4K.js";import"./FSRouterLink-Dks8Xst3.js";import"./VDialog-DVDVuzKx.js";import"./VOverlay-BbSDkhdW.js";import"./easing-DY7PVvcf.js";import"./lazy-C2Ebb5Qb.js";import"./router-CtJoThph.js";import"./scopeId-DyA9QDIL.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-asC3KTIY.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSText-BYQC3Ic2.js";import"./FSIcon-Cv5b5_mw.js";import"./VSlideGroup-B0ZZC1ea.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSToggleSet-CyGP23wJ.js";import"./FSWrapGroup-BfNYhfLG.js";import"./FSTextField-DEzcnsux.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./index-D8nFqSiv.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSLoader-aHYATYPz.js";import"./elevation-DDQ2H167.js";import"./FSRadio-CYJjJZsj.js";import"./VSelect-XmCefNUN.js";import"./VList-BNtbePWE.js";import"./border-D4RMkb9B.js";import"./variant-D6nKxsqG.js";import"./VImg-B9p2f7Ku.js";import"./VMenu-D8AKSLLQ.js";import"./FSColor-DWGb1vvL.js";import"./FSDialogSelectEntities-C10n10ka.js";import"./FSDialogSubmit-B1SrKju0.js";import"./FSDialog-YPhpFPtI.js";import"./FSAutocompleteField-CLJnN_Ec.js";import"./FSSearchField-BPic2_yk.js";import"./props-CkbQL5BV.js";import"./filter-DOEP_z0U.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
