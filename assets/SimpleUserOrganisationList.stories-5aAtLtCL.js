import{s as l}from"./iframe-DE0PSNpF.js";import o from"./FSSimpleUserOrganisationsList-rIAyOhY8.js";import{_ as g}from"./FSSimpleList-DN5AdeW7.js";import{F as h}from"./FSTile-DN2Kw3Ip.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-Bgfb5WUr.js";import"./composableFactory-C5I9e1F_.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DETXzOHY.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSCol-SFln5q6S.js";import"./FSLoader-oD3FVGdl.js";import"./useColors-Fl1lmcuN.js";import"./color-CSCN9iko.js";import"./elevation-DGIbz1Az.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSText-BHJjQfdE.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSSpan-Dc3tA2yx.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./size-_Zvqg3hZ.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSSearchField-I55_4ZuF.js";import"./FSTextField-CCN-qLav.js";import"./FSBaseField-C0jsUpQy.js";import"./useRules-BZhNjTTp.js";import"./VInput-BsWhr38M.js";import"./transition-CCN_XYGc.js";import"./density-D8tUBPLx.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./VLabel-B2mtnjlP.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BgljU0R7.js";import"./props-CkbQL5BV.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./VImg-D_d_1EC7.js";import"./useImages-qBmENObf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";import"./FSButtonEditIcon-CWmbg6YJ.js";import"./FSButtonRemoveIcon-B7YqgBS7.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";l();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ce={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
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
    `})},Te=["Default","ListWithoutSearch"];var s,a,m;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
    tileHeight: "60px",
    tileProps: (item) => ({
      onClick: () => action("onClick:item")(item),
    }),
    "click:edit": action("click:edit"),
    "click:remove": action("click:remove"),
  },
}`,...(m=(a=i.parameters)==null?void 0:a.docs)==null?void 0:m.source}}};var n,c,p;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    maxHeight: 0,
    showEdit: true,
    showRemove: true,
    showDraggable: false,
    direction: "row",
    itemLabel: "name",
    searchable: false,
    tileHeight: "60px",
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
}`,...(p=(c=r.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};export{i as Default,r as ListWithoutSearch,Te as __namedExportsOrder,Ce as default};
