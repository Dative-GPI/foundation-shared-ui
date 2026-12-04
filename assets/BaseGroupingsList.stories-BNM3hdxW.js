import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-Bvuituru.js";import r from"./FSBaseGroupingsList-D5ac3q_H.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DZ-LUQqf.js";import"./useBreakpoints-BUlwDCMl.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./color-CmU1hPGL.js";import"./elevation-CvGBrAyr.js";import"./FSCol-CbFaK-Y1.js";import"./FSRow-CA_gLnG8.js";import"./FSDataTableUI-3KtusVj1.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSTile-CHSlCXv8.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./FSSpan-C0hD_rtU.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./FSSearchField-CFXJchDd.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./FSButton-CnMC0QuD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./FSSelectField-CzEWFysK.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./dialog-transition-CgoHC2GQ.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./FSDivider-Cynm0nSi.js";import"./FSChip-iwM-4Nnr.js";import"./FSMenu-B862qL2H.js";import"./FSOptionGroup-BjdBCvaO.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-lhwc0ATv.js";import"./position-0YWoewom.js";import"./filter-WQ6XVx5a.js";import"./composableFactory-Cvrq7u9E.js";import"./base-xj8-rbMS.js";import"./FSGroupingTileUI-CWIMuIml.js";import"./FSEntityCountBadge-5AxeohR_.js";import"./FSColor-DFSmAlPn.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BKMTE8CP.js";import"./FSIconCard-N0xWBtB3.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./useImages-CfGbAlVp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./useGroupings-CaJgT8WW.js";const it={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{}}},e={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0}},p={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},mt=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {}
  },
}`,...(s=(m=o.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};var n,a,l;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
  },
}`,...(l=(a=e.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var u,g,d;p.parameters={...p.parameters,docs:{...(u=p.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSBaseGroupingsList },
    setup() {
      return { args };
    },
    template: \`
      <FSBaseGroupingsList
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelValue: [],
    groupingFilters: {},
    selectable: true,
    singleSelect: true,
  },
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,mt as __namedExportsOrder,it as default};
