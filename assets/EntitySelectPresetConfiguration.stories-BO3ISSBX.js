import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DwXgQ6rS.js";import{F as E}from"./FSSelectEntitiesField-BGnmC6Im.js";import{F as P}from"./FSSelectDashboardEntityPreset-DTOGHLqY.js";import{F as r}from"./FSEntitySelectPresetConfiguration-rLLy5njt.js";import{s as a}from"./settings.mock-BewzXONP.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DCShB-YT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BmIWtC-4.js";import"./useBreakpoints-SI6kURv0.js";import"./useSlots-BCTY6I8h.js";import"./FSCol-CW9w_jFJ.js";import"./css-B95V08Qz.js";import"./FSRow-BRUz8C5e.js";import"./useColors-DV2JO-RJ.js";import"./useRules-Dxh9h8F9.js";import"./attrs-MHE5gvkP.js";import"./index-BWWq-r2K.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./VInput-wklDkECJ.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./transition-zT-vWVdu.js";import"./density-SMNsfjKz.js";import"./VSelectionControl-DcqPXNMY.js";import"./index-B_6q26Ko.js";import"./VLabel-UyGS8-Mo.js";import"./loader-BhzQ4rl6.js";import"./VProgressLinear-XX5CdX_K.js";import"./intersectionObserver-BEsCRQVN.js";import"./anchor-B8Qnrq2Q.js";import"./rounded-D7XKqZwP.js";import"./VProgressCircular-Cge7DoVz.js";import"./FSEntityField-CfohL8ip.js";import"./FSBaseField-BPTLlCSs.js";import"./FSSelectField-M3S5bxmn.js";import"./FSDialogMenu-C725ksaX.js";import"./FSCard-BX1Lphlb.js";import"./FSRouterLink-BwOfIvKL.js";import"./VDialog-Dc4bXxUx.js";import"./VOverlay-G62JdHKg.js";import"./easing-DY7PVvcf.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Db6f4Ci_.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSText-BhZEvkyh.js";import"./FSIcon-BMPa4YUc.js";import"./VSlideGroup-BowKuZQZ.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSToggleSet-DznGkzbJ.js";import"./FSWrapGroup-Bia2GT6y.js";import"./FSTextField-3PvWni6A.js";import"./VTextField-CG-V1ahL.js";import"./VField-DSjFWGHl.js";import"./index-UiRQittj.js";import"./FSCheckbox-CZgBZNn_.js";import"./VCheckboxBtn-DRt2q_tW.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSLoader-DqBrYnTa.js";import"./elevation-cW7DwKlx.js";import"./FSRadio-Dx1f-x0q.js";import"./VSelect-BCcziGiK.js";import"./VList-BRiyuE7r.js";import"./border-BFSXOvKu.js";import"./variant-B2FcwuGG.js";import"./VImg-n3OB9Ox1.js";import"./VMenu-BOQh3k5G.js";import"./FSColor-BQESLsEe.js";import"./FSDialogSelectEntities-BCUsABnl.js";import"./FSDialogSubmit-apGw_DTA.js";import"./FSDialog-BXBnqtj1.js";import"./FSAutocompleteField-Dr6fkcN1.js";import"./FSSearchField-CCRRQoO4.js";import"./filter-DuEF_Riv.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
