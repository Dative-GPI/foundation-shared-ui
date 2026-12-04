import{a6 as p}from"./iframe-Bns9NQvz.js";import o from"./FSSimpleDeviceOrganisationsList-BSh_uDs3.js";import{F as g}from"./FSSimpleList-DI2u-dvT.js";import{F as h}from"./FSTile-C96jrJek.js";import"./preload-helper-Dp1pzeXC.js";import"./useDeviceOrganisations-lgK__IEM.js";import"./hubFactory-DsVa-23r.js";import"./useAppAuthToken-CGnxABCm.js";import"./composableFactory-rf5m9pV5.js";import"./base-CpwnInk9.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSCol-BisTvxip.js";import"./FSLoader-BpePMl0Q.js";import"./useColors-DMslDC7c.js";import"./color-CsOgBmzK.js";import"./elevation--aePn05g.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSSearchField-DkJO4_rF.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./transition-C8IOkPaZ.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./VImg-d5paW-Z_.js";import"./useImages-O8Ss24Q6.js";import"./base-CmdGny12.js";import"./FSButtonEditIcon-BqTKCZp6.js";import"./FSButtonRemoveIcon-SWwLFfSg.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-DD0P6lia.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Pe={title:"Core/Components/Lists/Simple Lists/SimpleDeviceOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleDeviceOrganisationsList:o},setup(){return{args:e}},template:`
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
    `})},We=["Default","ListWithoutSearch"];var a,s,m;i.parameters={...i.parameters,docs:{...(a=i.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(s=i.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var n,c,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{i as Default,r as ListWithoutSearch,We as __namedExportsOrder,Pe as default};
