import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-B6RQc5Th.js";import{F as E}from"./FSSelectEntitiesField-CObcLjEj.js";import{F as P}from"./FSSelectDashboardEntityPreset-BzuIEYXR.js";import{F as r}from"./FSEntitySelectPresetConfiguration-xgb5d09N.js";import{s as a}from"./settings.mock-ZmHeqt8y.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-m08o5kpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DvAfbAg3.js";import"./useBreakpoints-DJoKUrd3.js";import"./useSlots-BVLtknpd.js";import"./FSCol-DAjYLgeg.js";import"./css-BGmNJHgH.js";import"./FSRow-B-YPupWd.js";import"./useColors-VFE5FEy3.js";import"./useRules-BY99r-tG.js";import"./attrs-MHE5gvkP.js";import"./index-CUJJFIT2.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./VInput-CW1Ju9Ae.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./transition-CFNV2pCy.js";import"./density-ZsICmP2G.js";import"./VSelectionControl-Dvw_saQT.js";import"./index-CT1GKIer.js";import"./VLabel-CZmQ-LkE.js";import"./loader-RNd1XoQm.js";import"./VProgressLinear-BqPwsjTk.js";import"./intersectionObserver-DKEwcNCo.js";import"./anchor-DFSB0mSO.js";import"./rounded-Cm2f7gqg.js";import"./VProgressCircular-Dez56JIs.js";import"./FSEntityField-Cw3ryLuS.js";import"./FSBaseField-DRIwrBIo.js";import"./FSSelectField-sol0eaKP.js";import"./FSDialogMenu-B9HeTslu.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./VDialog-8uW94rY1.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSText-CgOKhj6k.js";import"./FSIcon--LO4mLZP.js";import"./VSlideGroup-BexqpcJi.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSToggleSet-Cp4GWxvJ.js";import"./FSWrapGroup-CvBK7AfS.js";import"./FSTextField-D2Ee3iEd.js";import"./VTextField-4OaVuvSd.js";import"./VField-ya82X81y.js";import"./index-gl0j5S3a.js";import"./FSCheckbox-B-WfJmRB.js";import"./VCheckboxBtn-j4NxNXcQ.js";import"./FSFadeOut-BH871G6E.js";import"./FSLoader-BV6nlvdH.js";import"./elevation-17sRFhIL.js";import"./FSRadio-B0yucCAZ.js";import"./VSelect-COVOmyCC.js";import"./VList-9d069jEf.js";import"./border-BUoDaK1f.js";import"./variant-Dd6_Hvhf.js";import"./VImg-CzW4H3h-.js";import"./VMenu-D-sXyAKW.js";import"./FSColor-4JEJgluz.js";import"./FSDialogSelectEntities-C0sTNDwT.js";import"./FSDialogSubmit-CLUcjEUv.js";import"./FSDialog-VpWKl6C7.js";import"./FSAutocompleteField-RGjqgn4P.js";import"./FSSearchField-W9lwc_FS.js";import"./filter-B3U5fa-p.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
