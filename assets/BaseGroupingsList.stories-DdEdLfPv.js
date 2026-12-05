import{a as c,b as S}from"./properties-Qw-O9fbT.js";import{F}from"./FSDataTable-mwdb-Z7r.js";import r from"./FSBaseGroupingsList-BO3nfEUo.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DKJYbotu.js";import"./useBreakpoints-DqD-EefS.js";import"./useColors-Vs2IEe9j.js";import"./css-SmRiKhXQ.js";import"./color-BISg-wJ0.js";import"./elevation-BemG7pDp.js";import"./FSCol-CRfJNEao.js";import"./FSRow-INmIKFdh.js";import"./FSDataTableUI-hMMwItwM.js";import"./FSText-BnJiFy9S.js";import"./useSlots-CBOFDV7Z.js";import"./FSTile-CMFUa2S1.js";import"./FSCard-BptRxQKu.js";import"./FSRouterLink-CFF_QY12.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./FSCheckbox-DIpcimJN.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./FSSpan-aX1ONj3t.js";import"./useRules-x0QjY4Q1.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./density-idTtANSd.js";import"./index-CDlFKbNm.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./index-CDgzm9bu.js";import"./transition-Cn4y-kzG.js";import"./FSSearchField-MRB-Ynd4.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./FSButton-DnvorPLM.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./FSSelectField-DNfRbvv8.js";import"./FSDialogMenu-DFPBTODd.js";import"./VDialog-t7DSUz_g.js";import"./VOverlay-DUC-m3jl.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./dialog-transition-CKExEw-m.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./VSlideGroup-hB7nw8oN.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSToggleSet-U4wfjBcB.js";import"./FSWrapGroup-BzSQum7h.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSRadio-CoWa8G-T.js";import"./VSelect-Bqz1altz.js";import"./VList-CRT9m3Bg.js";import"./border-CAV1mT-d.js";import"./variant-NANEeSka.js";import"./VImg-C135ON4i.js";import"./VMenu-C7fjdsCe.js";import"./FSDivider-CbuUWkMU.js";import"./FSChip-qFyukutj.js";import"./FSMenu-rn-yDUnn.js";import"./FSOptionGroup-CGKhXhvS.js";import"./searchTools-BJkFNaqN.js";import"./VBtn-CKpCxvMr.js";import"./position-DE4W2-UM.js";import"./filter-DEUA9sgD.js";import"./composableFactory-DEM1qMGh.js";import"./base-0_LGUNaf.js";import"./FSGroupingTileUI-CJ0Q4qni.js";import"./FSEntityCountBadge-CsqxVLy2.js";import"./FSColor-BxaL22Eg.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DyrFMwvX.js";import"./FSIconCard-BXTP3DdZ.js";import"./FSImage-CQlDy3z7.js";import"./FSImageUI-B_tgWAxU.js";import"./useImages-z_EXNm9S.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BJSo7W7H.js";import"./useGroupings-Ct7HrwHf.js";const pt={title:"Core/Components/Lists/Base Lists/BaseGroupingsList",component:r,tags:["autodocs"],argTypes:{...S([F],r),...c(r)}},o={render:t=>({components:{FSBaseGroupingsList:r},setup(){return{args:t}},template:`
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
    `}),args:{modelValue:[],groupingFilters:{},selectable:!0,singleSelect:!0}},it=["Default","Selectable","SingleSelect"];var i,m,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(d=(g=p.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{o as Default,e as Selectable,p as SingleSelect,it as __namedExportsOrder,pt as default};
