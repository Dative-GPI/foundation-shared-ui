import{a as g,b as u}from"./properties-Qw-O9fbT.js";import l from"./FSSwitch-Bv8Jz4PE.js";import{F as E}from"./FSSelectEntitiesField-CZBYabEt.js";import{F as P}from"./FSSelectDashboardEntityPreset-DAAkic2m.js";import{F as r}from"./FSEntitySelectPresetConfiguration-0ce1FzSH.js";import{s as a}from"./settings.mock-CaAp8Tj8.js";import{E as y}from"./applications-WAjZkOx7.js";import"./iframe-Mi2eNX2m.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BB0fkNzc.js";import"./useBreakpoints-C_woxSra.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./css-CPtEQI-m.js";import"./FSRow-DwHOXwQy.js";import"./useColors-ID7wYEyi.js";import"./useRules-C18I3UL8.js";import"./index-DzpMdIL-.js";import"./VDefaultsProvider-D61k8P8W.js";import"./VInput-FfklJrH8.js";import"./VIcon-CALWg0qU.js";import"./color-D0eHgHfR.js";import"./size-Me_OVGVz.js";import"./transition-Bz-WQG0V.js";import"./density-DwCNQOys.js";import"./VSelectionControl-BpvRzSPh.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./loader-hGVh0Fuq.js";import"./VProgressLinear-CG-KPv0d.js";import"./intersectionObserver-CjPH3Pov.js";import"./anchor-q-uUiDsq.js";import"./rounded-SLYbuqW-.js";import"./VProgressCircular-BxvNHW1P.js";import"./FSEntityField-yNtvRW53.js";import"./FSBaseField-hVnOEn1q.js";import"./FSSelectField-I0zNTr4X.js";import"./FSDialogMenu-15kfPiBA.js";import"./FSCard-Bi3yHnRH.js";import"./FSRouterLink-rgKTqnzA.js";import"./VDialog-C6ZvKHkL.js";import"./VOverlay-IHTCszhz.js";import"./easing-DY7PVvcf.js";import"./lazy-CkC6JbMR.js";import"./router-BfjfGIyX.js";import"./scopeId-BBUTI6pF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DVzKEBXs.js";import"./FSSlideGroup-CbOkHVP7.js";import"./FSButtonNextIcon-CECgl4fe.js";import"./FSButton-AWxWEMZe.js";import"./FSText-nAnQandJ.js";import"./FSIcon-y6WkFsx5.js";import"./VSlideGroup-Ojf8MK3G.js";import"./group-1Segt5IE.js";import"./VSlideGroupItem-De83fOls.js";import"./FSToggleSet-B153jJ9I.js";import"./FSWrapGroup-oKRmQDal.js";import"./FSTextField-D4hvv6fX.js";import"./VTextField--2PEycw0.js";import"./VField-J2ehurFp.js";import"./index-KutvwFBR.js";import"./FSCheckbox-DJYKeBtY.js";import"./VCheckboxBtn-BghAVlKL.js";import"./FSFadeOut-BFFTSpvg.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./FSRadio-HWrygArH.js";import"./VSelect-DGzIuHYC.js";import"./VList-DOtVLmS1.js";import"./border-DYxzXx1r.js";import"./variant-C74Ubfkk.js";import"./VImg-B6n46JUy.js";import"./VDivider-CIUYZiS9.js";import"./VMenu-BxHhIivw.js";import"./FSColor-D29Arfv8.js";import"./FSDialogSelectEntities-C23_OOlV.js";import"./FSDialogSubmit-kY0ayqfw.js";import"./FSDialog-CPo28q0K.js";import"./FSAutocompleteField-K55yVdsJ.js";import"./FSSearchField-DEKxMiYQ.js";import"./filter-wUlvuFHk.js";const Nt={title:"Core/Components/WidgetConfigurations/EntitySelectPresetConfiguration",component:r,tags:["autodocs"],argTypes:{...u([l,P,E],r),...g(r)}},c={render:d=>({components:{FSEntitySelectPresetConfiguration:r},setup(){return{args:d}},template:`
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
