import{a as c,b as S}from"./properties-BMq2UD_t.js";import{F}from"./FSDataTable-DyCqrCXm.js";import r from"./FSBaseGroupingsList-BDKPYCqt.js";import"./iframe-CkBeCRg1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-KN3S_Lf-.js";import"./useBreakpoints-BTX2vj2k.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./FSCol-DuxGvjN4.js";import"./FSRow-pvQOH7xM.js";import"./FSDataTableUI-Jr2PiSzb.js";import"./FSText-CyKReT4f.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSTile-DdDCeKXQ.js";import"./FSCard-B4zJhfCb.js";import"./FSRouterLink-CsvEWju6.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./FSCheckbox-C3rMB51p.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./FSSpan-DBfiF-xO.js";import"./useRules-C3IZK6GJ.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./density-CmXovJGs.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./VInput-CStiaVpG.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSButton-DibsBrvU.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSSelectField-gJMEDkBT.js";import"./FSDialogMenu-3J56CBo6.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./FSDivider-CdK55LpZ.js";import"./FSChip-DjKr_gSj.js";import"./FSMenu-DzEGrQ-T.js";import"./FSOptionGroup-3hNTPzWP.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-D9El6D-2.js";import"./position-CA_7mKIn.js";import"./filter-DjJHCnPl.js";import"./composableFactory-Cf8i2qw1.js";import"./base-C_IxgXkK.js";import"./FSGroupingTileUI-ZAC2vAWv.js";import"./FSEntityCountBadge-CDISfN5g.js";import"./FSColor--h_WNwl-.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BxBdolHY.js";import"./FSIconCard-B3EzreIO.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./useImages-DC15DTlR.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./useGroupings-BJtB9ocn.js";const mt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},st=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,st as __namedExportsOrder,mt as default};
