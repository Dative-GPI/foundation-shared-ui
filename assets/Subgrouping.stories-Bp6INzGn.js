import{a as l,b as m}from"./properties-Qw-O9fbT.js";import{a9 as o}from"./iframe-o7GgpNdu.js";import{F as c}from"./FSTile-DHSuf-M5.js";import{F as d}from"./FSSimpleTileUI-B4Z54uoY.js";import{F as n}from"./FSSubgroupingTileUI-D1ymp2M8.js";import{F as b}from"./FSLoadTile-DeEYhHy_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSCheckbox-BwrE-0eJ.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./FSCol-CBBt1YBe.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./density-CZHwXjVL.js";import"./index-2ij-qyu-.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./index-gJ20pEED.js";import"./transition-D10ufFqv.js";import"./FSIconCard-CNk1mSrq.js";import"./FSImage-D9NQLewT.js";import"./FSImageUI-DxYBZcFS.js";import"./FSLoader-DdvCd2sP.js";import"./elevation-B_fVqdLU.js";import"./VImg-C3IHoHl8.js";import"./rounded-Cvb6P2KU.js";import"./index-XlQsFLJ6.js";import"./useImages-B3IHY3zq.js";import"./composableFactory-CJj8kFxG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BloxA9xi.js";import"./FSEntityCountBadge-OTyeGUl8.js";import"./FSColor-BKt3asml.js";import"./badge-D9p4Oj7n.js";const so={title:"Shared/Components/Tiles/Subgrouping",component:n,tags:["autodocs"],argTypes:{...m([c,d],n),...l(n)}},r={args:{label:o[1].label,code:o[1].code,icon:o[1].icon,groupingLabel:o[1].groupingLabel,groupingIcon:o[1].groupingIcon,groupingColor:o[1].groupingColor,deviceOrganisationsCount:o[1].deviceOrganisationsCount},render:s=>({components:{FSSubgroupingTileUI:n,FSLoadTile:b},setup(){return{args:s}},template:`
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},i={args:{label:o[0].label,code:o[0].code,icon:o[0].icon,groupingLabel:o[0].groupingLabel,groupingIcon:o[0].groupingIcon,groupingColor:o[0].groupingColor,deviceOrganisationsCount:o[0].deviceOrganisationsCount},render:()=>({components:{FSSubgroupingTileUI:n},setup(){return{subgroupings:o}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <FSSubgroupingTileUI
        v-for="subgrouping in subgroupings"
        :key="subgrouping.id"
        :label="subgrouping.label"
        :code="subgrouping.code"
        :icon="subgrouping.icon"
        :groupingLabel="subgrouping.groupingLabel"
        :groupingIcon="subgrouping.groupingIcon"
        :groupingColor="subgrouping.groupingColor"
        :deviceOrganisationsCount="subgrouping.deviceOrganisationsCount"
      />
    </div>
    `})},lo=["Default","Variations"];var g,p,e;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: SUBGROUPINGS[1].label,
    code: SUBGROUPINGS[1].code,
    icon: SUBGROUPINGS[1].icon,
    groupingLabel: SUBGROUPINGS[1].groupingLabel,
    groupingIcon: SUBGROUPINGS[1].groupingIcon,
    groupingColor: SUBGROUPINGS[1].groupingColor,
    deviceOrganisationsCount: SUBGROUPINGS[1].deviceOrganisationsCount,
  },
  render: (args) => ({
    components: { FSSubgroupingTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: \`
    <FSSubgroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    \`
  })
}`,...(e=(p=r.parameters)==null?void 0:p.docs)==null?void 0:e.source}}};var u,t,a;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: SUBGROUPINGS[0].label,
    code: SUBGROUPINGS[0].code,
    icon: SUBGROUPINGS[0].icon,
    groupingLabel: SUBGROUPINGS[0].groupingLabel,
    groupingIcon: SUBGROUPINGS[0].groupingIcon,
    groupingColor: SUBGROUPINGS[0].groupingColor,
    deviceOrganisationsCount: SUBGROUPINGS[0].deviceOrganisationsCount,
  },
  render: () => ({
    components: { FSSubgroupingTileUI },
    setup() {
      return { subgroupings: SUBGROUPINGS };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <FSSubgroupingTileUI
        v-for="subgrouping in subgroupings"
        :key="subgrouping.id"
        :label="subgrouping.label"
        :code="subgrouping.code"
        :icon="subgrouping.icon"
        :groupingLabel="subgrouping.groupingLabel"
        :groupingIcon="subgrouping.groupingIcon"
        :groupingColor="subgrouping.groupingColor"
        :deviceOrganisationsCount="subgrouping.deviceOrganisationsCount"
      />
    </div>
    \`
  })
}`,...(a=(t=i.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};export{r as Default,i as Variations,lo as __namedExportsOrder,so as default};
