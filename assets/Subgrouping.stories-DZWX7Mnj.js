import{a as l,b as m}from"./properties-Qw-O9fbT.js";import{a7 as o}from"./iframe-BA_5j3Yx.js";import{F as c}from"./FSTile-BhscJEnC.js";import{F as d}from"./FSSimpleTileUI-DPxe8CKq.js";import{F as n}from"./FSSubgroupingTileUI-VU8O_FQr.js";import{F as b}from"./FSLoadTile-zZNkUSPy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./FSCheckbox-f3s3G2KI.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./useRules-ilGMijOd.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./density-CwoznOpw.js";import"./index-CMzvHKHp.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./FSIconCard-DsBLk_nT.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./VImg-NchEJ6yF.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./FSEntityCountBadge-BC3j5yPw.js";import"./FSColor-DO32_W6-.js";import"./badge-D9p4Oj7n.js";const ao={title:"Shared/Components/Tiles/Subgrouping",component:n,tags:["autodocs"],argTypes:{...m([c,d],n),...l(n)}},r={args:{label:o[1].label,code:o[1].code,icon:o[1].icon,groupingLabel:o[1].groupingLabel,groupingIcon:o[1].groupingIcon,groupingColor:o[1].groupingColor,deviceOrganisationsCount:o[1].deviceOrganisationsCount},render:s=>({components:{FSSubgroupingTileUI:n,FSLoadTile:b},setup(){return{args:s}},template:`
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
    `})},so=["Default","Variations"];var g,e,p;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(p=(e=r.parameters)==null?void 0:e.docs)==null?void 0:p.source}}};var u,t,a;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(a=(t=i.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};export{r as Default,i as Variations,so as __namedExportsOrder,ao as default};
