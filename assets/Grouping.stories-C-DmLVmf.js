import{a as s,b as l}from"./properties-Qw-O9fbT.js";import{aa as o}from"./iframe-Mi2eNX2m.js";import{F as c}from"./FSTile-CVnAWut0.js";import{F as d}from"./FSSimpleTileUI-DqoI4nFa.js";import{F as r}from"./FSGroupingTileUI-DdvPVB8m.js";import{F as G}from"./FSLoadTile-CelMzX1v.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Bi3yHnRH.js";import"./FSRow-DwHOXwQy.js";import"./css-CPtEQI-m.js";import"./useBreakpoints-C_woxSra.js";import"./FSRouterLink-rgKTqnzA.js";import"./useColors-ID7wYEyi.js";import"./VProgressCircular-BxvNHW1P.js";import"./color-D0eHgHfR.js";import"./intersectionObserver-CjPH3Pov.js";import"./size-Me_OVGVz.js";import"./FSCheckbox-DJYKeBtY.js";import"./FSIcon-y6WkFsx5.js";import"./VIcon-CALWg0qU.js";import"./FSSpan-BB0fkNzc.js";import"./useSlots-SJVUhN_d.js";import"./FSCol-BOD_w1bJ.js";import"./useRules-C18I3UL8.js";import"./VCheckboxBtn-BghAVlKL.js";import"./VSelectionControl-BpvRzSPh.js";import"./density-DwCNQOys.js";import"./index-Ds3Rk0Uz.js";import"./VLabel-USvNaPl3.js";import"./VInput-FfklJrH8.js";import"./index-DzpMdIL-.js";import"./transition-Bz-WQG0V.js";import"./FSIconCard-wnOITo50.js";import"./FSImage-CbzcFN-0.js";import"./FSImageUI-Qppxf8Be.js";import"./FSLoader-Bh-xRumn.js";import"./elevation-DkMsEqSF.js";import"./VImg-B6n46JUy.js";import"./rounded-SLYbuqW-.js";import"./index-KutvwFBR.js";import"./useImages-Dg9_lXRg.js";import"./composableFactory-BBkt5JTg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DCeUWmCy.js";import"./FSEntityCountBadge-D6fI6GMt.js";import"./FSColor-D29Arfv8.js";import"./badge-D9p4Oj7n.js";const ao={title:"Shared/Components/Tiles/Grouping",component:r,tags:["autodocs"],argTypes:{...l([c,d],r),...s(r)}},n={args:{label:o[0].label,code:o[0].code,icon:o[0].icon,iconColor:o[0].color,subgroupingCount:o[0].subgroupingCount},render:m=>({components:{FSGroupingTileUI:r,FSLoadTile:G},setup(){return{args:m}},template:`
    <FSGroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    `})},i={args:{label:o[0].label,code:o[0].code,icon:o[0].icon,iconColor:o[0].color,subgroupingCount:o[0].subgroupingCount},render:()=>({components:{FSGroupingTileUI:r},setup(){return{groupings:o.slice(0,6)}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <FSGroupingTileUI
        v-for="grouping in groupings"
        :key="grouping.id"
        :label="grouping.label"
        :code="grouping.code"
        :icon="grouping.icon"
        :iconColor="grouping.color"
        :subgroupingCount="grouping.subgroupingCount"
      />
    </div>
    `})},mo=["Default","Variations"];var p,e,t;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`{
    args: {
      label: GROUPINGS[0].label,
      code: GROUPINGS[0].code,
      icon: GROUPINGS[0].icon,
      iconColor: GROUPINGS[0].color,
      subgroupingCount: GROUPINGS[0].subgroupingCount,
    },
    render: (args) => ({
    components: { FSGroupingTileUI, FSLoadTile },
    setup() {
      return { args };
    },
    template: \`
    <FSGroupingTileUI
      v-model="args.modelValue"
      v-bind="args"
    />
    \`
  })
}`,...(t=(e=n.parameters)==null?void 0:e.docs)==null?void 0:t.source}}};var g,u,a;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: GROUPINGS[0].label,
    code: GROUPINGS[0].code,
    icon: GROUPINGS[0].icon,
    iconColor: GROUPINGS[0].color,
    subgroupingCount: GROUPINGS[0].subgroupingCount,
  },
  render: () => ({
    components: { FSGroupingTileUI },
    setup() {
      return { groupings: GROUPINGS.slice(0, 6) };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <FSGroupingTileUI
        v-for="grouping in groupings"
        :key="grouping.id"
        :label="grouping.label"
        :code="grouping.code"
        :icon="grouping.icon"
        :iconColor="grouping.color"
        :subgroupingCount="grouping.subgroupingCount"
      />
    </div>
    \`
  })
}`,...(a=(u=i.parameters)==null?void 0:u.docs)==null?void 0:a.source}}};export{n as Default,i as Variations,mo as __namedExportsOrder,ao as default};
