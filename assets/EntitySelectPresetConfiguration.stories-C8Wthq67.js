import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-DJpkFyJH.js";import{F as E}from"./FSSelectEntitiesField-CYJCKevN.js";import{F as P}from"./FSSelectDashboardEntityPreset-CIYDb22x.js";import{F as r}from"./FSEntitySelectPresetConfiguration-SN1dZvf9.js";import{s as a}from"./settings.mock-DTcbrVXq.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-Bp9Bjgpc.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSCol-Xbj7V-5e.js";import"./css-J5INed-7.js";import"./FSRow-BXvpFw5b.js";import"./useColors-DbidNPa-.js";import"./useRules-A47m6nC8.js";import"./index-KqrmgjWc.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./VInput-B-gvObcH.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./transition-9tt8Ko_E.js";import"./density-DjRrwrpK.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./VLabel-rvESlPiW.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./intersectionObserver-DE_1t0jw.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./VProgressCircular-C78jtxRu.js";import"./FSEntityField-jG1fsFYg.js";import"./FSBaseField-CicpQd_5.js";import"./FSSelectField-CznRtfGL.js";import"./FSDialogMenu-DKbIWEV3.js";import"./FSCard-C4Y7iaLs.js";import"./FSRouterLink-CJmS8FXl.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSText-CvrXZ9l8.js";import"./FSIcon-DgFNltrl.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSTextField-ucnxP3l7.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-Cb9y5HRs.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./FSColor-CsumtYcT.js";import"./FSDialogSelectEntities-BOq-PorA.js";import"./FSDialogSubmit-BbcpWwja.js";import"./FSDialog-DFRzElhV.js";import"./FSAutocompleteField-Yd6VNC3J.js";import"./FSSearchField-D2zdwnAE.js";import"./filter-CH2Jx9Qy.js";import"./dashboards-ttSPVkRQ.js";const Qt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
