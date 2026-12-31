import{s as l}from"./iframe-t61Uw_wq.js";import o from"./FSSimpleDeviceOrganisationsList-PghH2GRJ.js";import{_ as g}from"./FSSimpleList-BfvkacS6.js";import{F as h}from"./FSTile-CXNGKlY2.js";import"./preload-helper-Dp1pzeXC.js";import"./useDeviceOrganisations-BWlCqBji.js";import"./hubFactory-a4nc3lGL.js";import"./useAppAuthToken-Dw18k__y.js";import"./composableFactory-BtcDWE_P.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./base-Bxw_7ynF.js";import"./deviceOrganisationDetails-D8wIMXJc.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSCol-Cd028VgW.js";import"./FSLoader-CASZ-SRY.js";import"./useColors-CDZmJYrK.js";import"./color-DRizlGtg.js";import"./elevation-COjrnQjq.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSText-nVm17Fai.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSSpan-USu0kJ9F.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./size-lrvAa6yI.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSSearchField-C5wJ3yoM.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./props-CkbQL5BV.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./VImg-Bc5hCEoO.js";import"./useImages-93pTM8DN.js";import"./base-CmdGny12.js";import"./FSButtonEditIcon-GQlqq-PE.js";import"./FSButtonRemoveIcon-C_uxllRj.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";l();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Be={title:"Core/Components/Lists/Simple Lists/SimpleDeviceOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleDeviceOrganisationsList:o},setup(){return{args:e}},template:`
      <FSSimpleDeviceOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    `}),args:{maxHeight:100,showEdit:!1,showRemove:!1,showDraggable:!1,direction:"column",itemLabel:"label",searchable:!0,tileProps:e=>({onClick:()=>t("onClick:item")(e)}),"click:edit":t("click:edit"),"click:remove":t("click:remove")}},r={args:{maxHeight:0,showEdit:!0,showRemove:!0,showDraggable:!1,direction:"column",itemLabel:"label",searchable:!1},render:e=>({components:{FSSimpleDeviceOrganisationsList:o},setup(){return{args:e}},template:`
      <FSSimpleDeviceOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    `})},Ie=["Default","ListWithoutSearch"];var a,s,m;i.parameters={...i.parameters,docs:{...(a=i.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSimpleDeviceOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSSimpleDeviceOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    \`,
  }),
  args: {
    maxHeight: 100,
    showEdit: false,
    showRemove: false,
    showDraggable: false,
    direction: "column",
    itemLabel: "label",
    searchable: true,
    tileProps: (item) => ({
      onClick: () => action("onClick:item")(item),
    }),
    "click:edit": action("click:edit"),
    "click:remove": action("click:remove"),
  },
}`,...(m=(s=i.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var n,c,p;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    maxHeight: 0,
    showEdit: true,
    showRemove: true,
    showDraggable: false,
    direction: "column",
    itemLabel: "label",
    searchable: false,
  },

  render: (args) => ({
    components: {
      FSSimpleDeviceOrganisationsList,
    },

    setup() {
      return {
        args
      };
    },

    template: \`
      <FSSimpleDeviceOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    \`,
  }),
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};export{i as Default,r as ListWithoutSearch,Ie as __namedExportsOrder,Be as default};
