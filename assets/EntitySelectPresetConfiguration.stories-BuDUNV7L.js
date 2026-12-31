import{a as g,b as u}from"./properties-BMq2UD_t.js";import l from"./FSSwitch-DMdFf443.js";import{F as E}from"./FSSelectEntitiesField-C51XwMl3.js";import{F as P}from"./FSSelectDashboardEntityPreset-Dc_mglWm.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Uw8YN5rC.js";import{s as a}from"./settings.mock-rtcnTkD3.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CBSP965r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useBreakpoints-5qf3p28L.js";import"./FSCol-C6hAAl5_.js";import"./css-CZjRhrIJ.js";import"./FSRow-BKKDkAVt.js";import"./useColors-B9Ga33B2.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./index-DMtYqd5e.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./VInput-BVzWMLQy.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./VSelectionControl-DPXMyEEO.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./VProgressCircular-PvWtt3gy.js";import"./FSEntityField-MN_VF9wB.js";import"./FSBaseField-iElY2A4s.js";import"./FSSelectField-XJdEN-k1.js";import"./FSDialogMenu-hwPkcA2U.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./VDialog-B7LUOe3Y.js";import"./VOverlay-HjrGNQ60.js";import"./easing-DY7PVvcf.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-zJH15o0d.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSButton-CYG9BlzJ.js";import"./FSText-al-eTlJz.js";import"./FSIcon-BX4CHYfq.js";import"./VSlideGroup-BHwcKWNJ.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSTextField-bvyGMNxG.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./index-CtBmc7AS.js";import"./FSCheckbox-Bzy5CU0a.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./FSFadeOut-YGyWmHQL.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./FSRadio-BFgghQEm.js";import"./VSelect-wYGUmG8B.js";import"./VList-BAgZ15fx.js";import"./border-Dy1r9YLN.js";import"./variant-DDZTu_MN.js";import"./VImg-CfkcXqpR.js";import"./VMenu-bmi8pWVg.js";import"./FSColor-8npGa3Bn.js";import"./FSDialogSelectEntities-C6lnlb31.js";import"./FSDialogSubmit-C4TFCErR.js";import"./FSDialog-BymzCjYf.js";import"./FSAutocompleteField-CoqQ-U1L.js";import"./FSSearchField-C2-W5Czl.js";import"./props-CkbQL5BV.js";import"./filter-DVvxZtTd.js";const Rt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
