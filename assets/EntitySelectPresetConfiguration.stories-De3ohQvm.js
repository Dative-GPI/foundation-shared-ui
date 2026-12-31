import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-55m-xQrg.js";import{F as E}from"./FSSelectEntitiesField-CpZCYcRY.js";import{F as P}from"./FSSelectDashboardEntityPreset-Bx71-OKh.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Dvig7yME.js";import{s as a}from"./settings.mock-qKs_ZJhv.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-t61Uw_wq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-USu0kJ9F.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSCol-Cd028VgW.js";import"./css-BSHvCbFd.js";import"./FSRow-COLt22nu.js";import"./useColors-CDZmJYrK.js";import"./useRules-DlGsDjNf.js";import"./attrs-MHE5gvkP.js";import"./index-DlWtMRhC.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./VInput-DKV57nUl.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./intersectionObserver-Bn79pqEF.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./VProgressCircular-BXss7C5q.js";import"./FSEntityField-Bb4oeicg.js";import"./FSBaseField-DASBNasu.js";import"./FSSelectField-mxlFfx5S.js";import"./FSDialogMenu-DPrPbqCI.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./VDialog-CdXtXzxm.js";import"./VOverlay-D2rmqGIU.js";import"./easing-DY7PVvcf.js";import"./lazy-D6dWcwXf.js";import"./router-BjiUc8M1.js";import"./scopeId-DqZI3lHs.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Cy5oGBWX.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSText-nVm17Fai.js";import"./FSIcon-CIeoubGq.js";import"./VSlideGroup-rQ0DyBH6.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSToggleSet-CnzMR7h4.js";import"./FSWrapGroup-6_kgpUWQ.js";import"./FSTextField-Chtw2UzX.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./index-r4WpFvsW.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSLoader-CASZ-SRY.js";import"./elevation-COjrnQjq.js";import"./FSRadio-CVplYC6Z.js";import"./VSelect-Bgff_SNk.js";import"./VList-BzD1KLdY.js";import"./border-DdhkMj8F.js";import"./variant-CG48M_xs.js";import"./VImg-Bc5hCEoO.js";import"./VMenu-B65fJ57W.js";import"./FSColor-Cgnt0X8T.js";import"./FSDialogSelectEntities-Db6rVIjN.js";import"./FSDialogSubmit-rDCEsJpb.js";import"./FSDialog-CAPIwmsP.js";import"./FSAutocompleteField-DmNGlH9X.js";import"./FSSearchField-C5wJ3yoM.js";import"./props-CkbQL5BV.js";import"./filter-B7O8XgbZ.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
      <FSEntitySelectPresetConfiguration
        v-model:useEntityPreset="args.useEntityPreset"
        v-model:entityPresetCode="args.entityPresetCode"
        v-model:entityType="args.entityType"
        v-model:entitiesIds="args.entitiesIds"
        v-bind="args"
      />
    `})},t={...c,args:{settings:a,useEntityPreset:!1,entityPresetCode:"",entityType:y.Device,entitiesIds:[]}},e={...c,args:{settings:a,useEntityPreset:!0,entityPresetCode:"locations",entityType:y.Device,entitiesIds:[]}},Vt=["CustomEntities","UsePreset"];var i,o,s;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: false,
    entityPresetCode: "",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(s=(o=t.parameters)==null?void 0:o.docs)==null?void 0:s.source}}};var m,p,n;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  ...BaseStory,
  args: {
    settings: settingsMock,
    useEntityPreset: true,
    entityPresetCode: "locations",
    entityType: EntityType.Device,
    entitiesIds: [],
  },
}`,...(n=(p=e.parameters)==null?void 0:p.docs)==null?void 0:n.source}}};export{t as CustomEntities,e as UsePreset,Vt as __namedExportsOrder,Rt as default};
