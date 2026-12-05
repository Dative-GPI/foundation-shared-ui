import{a9 as p}from"./iframe-oAv8dEFM.js";import o from"./FSSimpleUserOrganisationsList-S_VUixyA.js";import{_ as g}from"./FSSimpleList-CpNdiWa9.js";import{F as h}from"./FSTile-DN9MnEsN.js";import"./preload-helper-Dp1pzeXC.js";import"./useUserOrganisations-ZsaElv2G.js";import"./composableFactory-Db6-qJ2Z.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-NAFu9BGf.js";import"./FSRow-CRUcO92-.js";import"./css-igWhbTIH.js";import"./useBreakpoints-6lQKgfvh.js";import"./FSCol-Fo5HCwXK.js";import"./FSLoader-B8gu8hjI.js";import"./useColors-eGSZYKOI.js";import"./color-LjPVRfow.js";import"./elevation-BULy9RU2.js";import"./FSFadeOut-BXXfyasS.js";import"./FSSlideGroup-CSUay-zV.js";import"./FSButtonNextIcon-BCN7yozg.js";import"./FSButton-DaV9d4P0.js";import"./FSRouterLink-CI9owGAj.js";import"./FSText-t5kZgSLR.js";import"./useSlots-ouNS1fsA.js";import"./FSSpan-CYzsXPBG.js";import"./FSIcon-BK3rZzTK.js";import"./VIcon-BJBJIl9v.js";import"./size-U9D4Kv4N.js";import"./FSCard-T9mqilgC.js";import"./VProgressCircular-DNtaXojr.js";import"./intersectionObserver-BX5KGs6d.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Du0sy0sA.js";import"./index-CAsRS_M4.js";import"./group-BRDJEbRy.js";import"./VSlideGroupItem-C95Nq05n.js";import"./FSSearchField-DTVTWQN5.js";import"./FSTextField-Dl6qw9d_.js";import"./FSBaseField-BPmuipAs.js";import"./useRules-E1O2eHb7.js";import"./VTextField-By975V-6.js";import"./VField-oQPCiUM9.js";import"./transition-COAzpLhB.js";import"./VLabel-DExzdbov.js";import"./VInput-CsYHE2C6.js";import"./density-DpSC4mCc.js";import"./loader-DavPtIOn.js";import"./VProgressLinear-BBoN9hGh.js";import"./anchor-k5doXiBg.js";import"./rounded-BiragKcv.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-De9HNF_A.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BOvjl7Xe.js";import"./props-CkbQL5BV.js";import"./FSImage-CuH29N-T.js";import"./FSImageUI-0YnwpsQx.js";import"./VImg-C-KWeV-r.js";import"./useImages-JIkmuVwF.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CjrUKUQo.js";import"./FSButtonEditIcon-BtUz9Zqt.js";import"./FSButtonRemoveIcon-BOnc8FsU.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSCheckbox-BsnONK3X.js";import"./VCheckboxBtn-CJM6VFZN.js";import"./VSelectionControl-cVZ6NuNv.js";import"./index-DsnIUS7s.js";p();const{action:t}=__STORYBOOK_MODULE_ACTIONS__,Ue={title:"Core/Components/Lists/Simple Lists/SimpleUserOrganisationsList",component:o,subcomponents:{FSSimpleList:g,FSTile:h},tags:["autodocs"],argTypes:{direction:{control:"select",options:["column","row"]},"click:edit":{action:"click:edit"},"click:remove":{action:"click:remove"}}},i={render:e=>({components:{FSSimpleUserOrganisationsList:o},setup(){return{args:e}},template:`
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
    `})},Ce=["Default","ListWithoutSearch"];var a,s,m;i.parameters={...i.parameters,docs:{...(a=i.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(s=i.parameters)==null?void 0:s.docs)==null?void 0:m.source}}};var n,c,l;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
