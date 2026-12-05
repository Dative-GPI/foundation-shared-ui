import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-D_bDIiwx.js";import{F as E}from"./FSSelectEntitiesField-iwSknUrD.js";import{F as P}from"./FSSelectDashboardEntityPreset-CsFsiveY.js";import{F as r}from"./FSEntitySelectPresetConfiguration-Cc2RgKiB.js";import{s as a}from"./settings.mock-D25Nh9sF.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-CqaQTXhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Cigt6HQ5.js";import"./useBreakpoints-7I0ayDPc.js";import"./useSlots-j8gPBmhn.js";import"./FSCol-Cwu5D1SH.js";import"./css-CTi5GDz8.js";import"./FSRow-KyG-G4t4.js";import"./useColors-CW83VpO0.js";import"./useRules-GoBI7Ym2.js";import"./attrs-MHE5gvkP.js";import"./index-GbsXjlHU.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./VInput-CUxohOSp.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./transition-cZksfqAw.js";import"./density-HjwagAH_.js";import"./VSelectionControl-BuX0H___.js";import"./index-CMGC8Mb5.js";import"./VLabel-B1MvBBM5.js";import"./loader-C-V43v27.js";import"./VProgressLinear-DHTzBir_.js";import"./intersectionObserver-BbWUxd57.js";import"./anchor-ubzqal2j.js";import"./rounded-DuTI7A7b.js";import"./VProgressCircular-Bj1JBNa6.js";import"./FSEntityField-BPap0Qm9.js";import"./FSBaseField-DvrmTAzk.js";import"./FSSelectField-DiZl7a02.js";import"./FSDialogMenu-B_4ssB9X.js";import"./FSCard-DJEuwrFk.js";import"./FSRouterLink-Bcec8x0Q.js";import"./VDialog-B-DsH36Q.js";import"./VOverlay-BQLULMKj.js";import"./easing-DY7PVvcf.js";import"./lazy-C8epJqyf.js";import"./router-D6I3ueXX.js";import"./scopeId-DjJhUbGJ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BSLxIYEQ.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSText-D37cMHUP.js";import"./FSIcon-BsqnJI98.js";import"./VSlideGroup-BwcSqDQX.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSToggleSet-BXxMcn-N.js";import"./FSWrapGroup-BX7fND-5.js";import"./FSTextField-CyLMPtJU.js";import"./VTextField-BY6wN4kB.js";import"./VField-2tInPkDC.js";import"./index-Cqbt-H4n.js";import"./FSCheckbox-rhLLa7bD.js";import"./VCheckboxBtn-CK1eLeOJ.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSLoader-Cn4ADndb.js";import"./elevation-DTU_jagA.js";import"./FSRadio-BO3CpRHs.js";import"./VSelect-Cms6cEl2.js";import"./VList-CtI1gibM.js";import"./border-BjmTW0h-.js";import"./variant-CpBki0WJ.js";import"./VImg-Cp6dxyK8.js";import"./VMenu-Rxocd_tY.js";import"./FSColor-Da43_VVe.js";import"./FSDialogSelectEntities-BhIsbio9.js";import"./FSDialogSubmit-ChmSfdn9.js";import"./FSDialog-CeJdRfPv.js";import"./FSAutocompleteField-CbVneVHT.js";import"./FSSearchField-Wm6K5J4p.js";import"./filter-_3Z7BdRK.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
