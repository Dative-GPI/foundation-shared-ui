import{s as p}from"./iframe-Duwswhw1.js";import o from"./FSSimpleUserOrganisationsList-3COz6hi1.js";import{_ as g}from"./FSSimpleList-27nZYqMM.js";import{F as h}from"./FSTile-CmJ6mmh5.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-Dx3zxBHb.js";import"./composableFactory-BqeNWlJv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DedxH9DQ.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSCol-BiSBu27b.js";import"./FSLoader-DqV7sbr1.js";import"./useColors-DsH6avu4.js";import"./color-BQIPoXNI.js";import"./elevation-DG6H6SV0.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSSearchField-CfaVm4xW.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./useRules-CDOpGWQI.js";import"./VInput-D4JaZ_2l.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./props-CkbQL5BV.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./VImg-rfkyEeN7.js";import"./useImages-DtU1Qufr.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSButtonEditIcon-DscjfKSX.js";import"./FSButtonRemoveIcon-CxoHeBvf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ue={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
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
