import{s as p}from"./iframe-Bao-OUmR.js";import o from"./FSSimpleUserOrganisationsList-BVy3Awgu.js";import{_ as g}from"./FSSimpleList-CM8kaEWR.js";import{F as h}from"./FSTile-Bs-S6vaV.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-B3i3UCHW.js";import"./composableFactory-BWXr1naz.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Bon0lED5.js";import"./FSRow-CuOoJEzT.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./FSCol-SbtrZ6o0.js";import"./FSLoader-OcbnccS_.js";import"./useColors-Cp5QIfjM.js";import"./color-DI0vkQ8V.js";import"./elevation-Dkr9eXxt.js";import"./FSFadeOut-D7EOxyM8.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./FSButton-3JpaznIr.js";import"./FSRouterLink-Dv5nvmjp.js";import"./FSText-CukNoJWl.js";import"./useSlots-CUugBx_z.js";import"./FSSpan-CTB0u2bP.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./size-C7C4LaU-.js";import"./FSCard-EzdnbMrk.js";import"./VProgressCircular-Chfbgu5C.js";import"./intersectionObserver-DGaMNDBi.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-2i2Y0TrG.js";import"./index-DQ9etba8.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSSearchField-65xHPwn8.js";import"./FSTextField-BZNWBAs9.js";import"./FSBaseField-BbSOz2li.js";import"./useRules-Bb6RMKS4.js";import"./VInput-Cw97jCaM.js";import"./transition-Fuy7__FD.js";import"./density-CN0LT2zM.js";import"./VTextField-C4ZyHKKV.js";import"./VField-DzAPgObk.js";import"./VLabel-zSl7MVbt.js";import"./loader-DR1JE9xS.js";import"./VProgressLinear-DbgvSCGy.js";import"./anchor-BrmyqoI7.js";import"./rounded-Cd5QwxpS.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZl4WbYa.js";import"./props-CkbQL5BV.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./VImg-CQioRkJR.js";import"./useImages-BR5LQWTB.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";import"./FSButtonEditIcon-DWXhxZvX.js";import"./FSButtonRemoveIcon-BlwNnLGB.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-YC3wt3U4.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./index-Cpy24sHI.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ue={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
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
