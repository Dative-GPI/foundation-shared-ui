import{s as p}from"./iframe-N_eZX91G.js";import o from"./FSSimpleUserOrganisationsList-B8jz93AJ.js";import{_ as g}from"./FSSimpleList-CqwJt3af.js";import{F as h}from"./FSTile-B_3B0vRV.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-DKavOGoa.js";import"./composableFactory-BWuivuWL.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-CHNTGjx2.js";import"./FSRow-Cr7N7pe6.js";import"./css-B6jVcL5O.js";import"./useBreakpoints-YVsobryZ.js";import"./FSCol-Bs5xjseE.js";import"./FSLoader-Bi3O1pRM.js";import"./useColors-DCqw6_4O.js";import"./color-CcxwSv-O.js";import"./elevation-Bc4__Yqa.js";import"./FSFadeOut-AVZkGDTU.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSText-BdWKA7sD.js";import"./useSlots-BQMmUBEX.js";import"./FSSpan-CxZdmX1U.js";import"./FSIcon-CWXYB0Ys.js";import"./VIcon-D9X-vKoW.js";import"./size-t5A3ubR6.js";import"./FSCard-Ci3-P-3B.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSSearchField-CItOGVfy.js";import"./FSTextField-e7WXZuTj.js";import"./FSBaseField-DuRXDtZI.js";import"./useRules-D7ZJnK71.js";import"./VInput-D5Ac0r-T.js";import"./transition-CSCRBuTx.js";import"./density-CGzq8DKi.js";import"./VTextField-BVxLkhu_.js";import"./VField-DBuFvs83.js";import"./VLabel-6P2145jJ.js";import"./loader-CtezURM-.js";import"./VProgressLinear-DlbcXLFo.js";import"./anchor-D411j8ez.js";import"./rounded-sbOa14q5.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-C_bkVv5R.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B9wc0nUu.js";import"./props-CkbQL5BV.js";import"./FSImage-C4bveyB1.js";import"./FSImageUI-DwTwK_h7.js";import"./VImg-CaTLa4no.js";import"./useImages-Cn108Sk9.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTkzEeDX.js";import"./FSButtonEditIcon-BJL3ghv8.js";import"./FSButtonRemoveIcon-Cn11nHwj.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-CiqnKaCk.js";import"./VCheckboxBtn-DJwN5vLT.js";import"./VSelectionControl-CIDpuITK.js";import"./index-BxcPz0vl.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ue={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
      <FSSimpleUserOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        :tileHeight="args.tileHeight"
        direction="row"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    `}),args:{maxHeight:100,showEdit:!1,showRemove:!1,showDraggable:!1,direction:"row",itemLabel:"name",searchable:!0,tileHeight:"60px",tileProps:e=>({onClick:()=>t("onClick:item")(e)}),"click:edit":t("click:edit"),"click:remove":t("click:remove")}},r={args:{maxHeight:0,showEdit:!0,showRemove:!0,showDraggable:!1,direction:"row",itemLabel:"name",searchable:!1,tileHeight:"60px"},render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
      <FSSimpleUserOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        :tileHeight="args.tileHeight"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    `})},Ce=["Default","ListWithoutSearch"];var s,a,m;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSimpleUserOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSSimpleUserOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        :tileHeight="args.tileHeight"
        direction="row"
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
    direction: "row",
    itemLabel: "name",
    searchable: true,
    tileHeight: '60px',
    tileProps: (item) => ({
      onClick: () => action("onClick:item")(item),
    }),
    "click:edit": action("click:edit"),
    "click:remove": action("click:remove"),
  },
}`,...(m=(a=i.parameters)==null?void 0:a.docs)==null?void 0:m.source}}};var n,c,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    maxHeight: 0,
    showEdit: true,
    showRemove: true,
    showDraggable: false,
    direction: "row",
    itemLabel: "name",
    searchable: false,
    tileHeight: '60px',
  },

  render: (args) => ({
    components: {
      FSSimpleUserOrganisationsList,
    },

    setup() {
      return {
        args
      };
    },

    template: \`
      <FSSimpleUserOrganisationsList
        :maxHeight="args.maxHeight"
        :showEdit="args.showEdit"
        :showRemove="args.showRemove"
        :showDraggable="args.showDraggable"
        :direction="args.direction"
        :itemLabel="args.itemLabel"
        :searchable="args.searchable"
        :tileHeight="args.tileHeight"
        @click:edit="args['click:edit']"
        @click:remove="args['click:remove']"
      />
    \`,
  }),
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{i as Default,r as ListWithoutSearch,Ce as __namedExportsOrder,Ue as default};
