import{s as l}from"./iframe-CHdT1Dsh.js";import o from"./FSSimpleUserOrganisationsList-CXLXViAO.js";import{_ as g}from"./FSSimpleList-Bae_DNwH.js";import{F as h}from"./FSTile-DvZdVBom.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-CSMZ8_uk.js";import"./composableFactory-CYU2rHlA.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-MBHtFBH9.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSCol-TykoByYv.js";import"./FSLoader-DV8SqFEO.js";import"./useColors-DcO9tLdB.js";import"./color-DRFkTEW5.js";import"./elevation-CjaLGctB.js";import"./FSFadeOut-CmTR45D5.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSText-jkujOz3O.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSSpan-DOgtGiXg.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./size-BDsGud4c.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./VImg-yNZvnhdu.js";import"./useImages-Bope4cdv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSButtonEditIcon-CRj9AKZN.js";import"./FSButtonRemoveIcon-yDLStLYp.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";l();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ce={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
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
