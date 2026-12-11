import{s as p}from"./iframe-CZvzSczF.js";import o from"./FSSimpleDeviceOrganisationsList-BWsbu4mT.js";import{_ as g}from"./FSSimpleList-B1h48Ugz.js";import{F as h}from"./FSTile-DRzkZcdO.js";import"./preload-helper-Dp1pzeXC.js";import"./useDeviceOrganisations-B_0Z1v9r.js";import"./hubFactory-DXoGg_hs.js";import"./useAppAuthToken-DFbyp-Af.js";import"./composableFactory-OjQdHFCp.js";import"./base-6GWDfMcs.js";import"./deviceConnectivityDetails-DsuFztYx.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./pathCrumb-Db-cq5HI.js";import"./address-CE2z3AEI.js";import"./subgroupingInfos-CBtJpNmo.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./FSCol-CLCV9I-L.js";import"./FSLoader-D0ChSUP8.js";import"./useColors-DzcpmsPr.js";import"./color-GuHiTvfA.js";import"./elevation-BYBJa_Vl.js";import"./FSFadeOut-C99ml-C2.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSButton-gCJcwfeu.js";import"./FSRouterLink-BnqjnATq.js";import"./FSText-B-7ceX49.js";import"./useSlots-BZcqdxTB.js";import"./FSSpan-DFQUkiZb.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./size-C6G_bHus.js";import"./FSCard-DnwUEORs.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BYECd1WJ.js";import"./index-mr02Il3N.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSSearchField-DRvyaJde.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./useRules-BpTpQiaU.js";import"./VInput-BmH2EQHT.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./props-CkbQL5BV.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./VImg-COb_6i_p.js";import"./useImages-C5lMg_Hh.js";import"./base-CmdGny12.js";import"./FSButtonEditIcon-BD-CN057.js";import"./FSButtonRemoveIcon-0CmJ9AJr.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,ye={title:"Core/Components/Lists/Simple Lists/SimpleDeviceOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleDeviceOrganisationsList:o},setup(){return{args:e}},template:`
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
    `})},Ae=["Default","ListWithoutSearch"];var a,s,m;i.parameters={...i.parameters,docs:{...(a=i.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(l=(c=r.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};export{i as Default,r as ListWithoutSearch,Ae as __namedExportsOrder,ye as default};
