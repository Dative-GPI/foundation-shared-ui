import{a as g,b as u}from"./properties-Bh9z9y1n.js";import l from"./FSSwitch-BkdHEcU5.js";import{F as E}from"./FSSelectEntitiesField-lvlNfpUb.js";import{F as P}from"./FSSelectDashboardEntityPreset-CTxuUKb8.js";import{F as r}from"./FSEntitySelectPresetConfiguration-C9QZiPEZ.js";import{s as a}from"./settings.mock-BkI9l5o0.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-BH4-ANPI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BL9yI-eD.js";import"./useBreakpoints-C_4cc6EY.js";import"./useSlots-DXLDqfrS.js";import"./FSCol-DN5hATBE.js";import"./css-veo0I_SR.js";import"./FSRow-CYsqV3ei.js";import"./useColors-b9iW5NUu.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./index-B-Qutnfi.js";import"./VDefaultsProvider-DbarXfNY.js";import"./VInput-CPA_bpAY.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./VSelectionControl-CeGilEh2.js";import"./index-DWfEsNbz.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./VProgressCircular-C61OlY_a.js";import"./FSEntityField-Cq4PRKvJ.js";import"./FSBaseField-PjyyTPcu.js";import"./FSSelectField-BPaeNxI4.js";import"./FSDialogMenu-D8LmO9FI.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./VDialog-lDljvBb2.js";import"./VOverlay-CzAD_2-G.js";import"./easing-DY7PVvcf.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7o-_ky7u.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSText-D6D59gb_.js";import"./FSIcon-BychSWsL.js";import"./VSlideGroup-zbbZ3Arp.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSToggleSet-C1LMcdKe.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./FSTextField-B_RoYreF.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./index-TzuLTxkm.js";import"./FSCheckbox--LTy2tYt.js";import"./VCheckboxBtn-D_5uOXkd.js";import"./FSFadeOut-D8HC-V5G.js";import"./FSLoader-DQw6XwiG.js";import"./elevation-D74fCQWm.js";import"./FSRadio-ChWnAhXi.js";import"./VSelect-Bye9LVDc.js";import"./VList-BfbOr7JR.js";import"./border-fdcCeNVY.js";import"./variant-CApI8qPr.js";import"./VImg-CLc_QuuD.js";import"./VMenu-C1-24HG7.js";import"./FSColor-CU2ftEzs.js";import"./FSDialogSelectEntities-DZpgxlg4.js";import"./FSDialogSubmit-C2R5IlRx.js";import"./FSDialog-DEISz9x2.js";import"./FSAutocompleteField-CcMI7B69.js";import"./FSSearchField-gHvTFjKN.js";import"./props-CkbQL5BV.js";import"./filter-DRj73PIy.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
