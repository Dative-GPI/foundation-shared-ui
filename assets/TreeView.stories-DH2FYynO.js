import{F as n}from"./FSTreeView-C4QwNEnl.js";import{F as m}from"./FSIcon-BAj-WuY7.js";import{F as p}from"./FSCol-BkhUY45U.js";import"./iframe-BA4YvDXV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CXsyNz-A.js";import"./useBreakpoints-uE1swXB9.js";import"./useColors-Qw2_e5NM.js";import"./css-Dv8y04Ht.js";import"./color-CtvvVvxy.js";import"./elevation-BazApoNK.js";import"./VList-9fCtfHhM.js";import"./index-TAvX5UWw.js";import"./transition-9__N8JpF.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./border-CO7FqMSb.js";import"./density-DK8SSnBf.js";import"./rounded-D1GhDbXm.js";import"./router-LPP0-oQ6.js";import"./variant-DI8eInup.js";import"./index-BDQp_OpT.js";import"./size-ChtvE9TN.js";import"./VImg-BcS9Qjd9.js";import"./index-Cef_DBAF.js";import"./VIcon-DI4mIUoj.js";import"./VDivider-B0LXxBVY.js";import"./VBtn-BdIopoZY.js";import"./group-BmeYL8ST.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./intersectionObserver-DXqyntog.js";import"./anchor-CMOPXtNZ.js";import"./position--Qi8EWXm.js";import"./VProgressCircular-BHSwQN8w.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./VLabel-zolNNKkz.js";import"./filter-CD4OMRSh.js";const Q={title:"Shared/Components/TreeView",component:n,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:t=>({components:{FSTreeView:n,FSCol:p,FSIcon:m},props:Object.keys(t),setup(){return{...t}},template:`
    <FSCol>
      <FSTreeView
        width="100%"
        :items="args.items"

      >
        <template
          #prepend="{ item }"
        >
          <FSIcon :icon="item.icon" />
        </template>
      </FSTreeView>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
    </FSCol>`})},R=["Variations"];var r,o,i;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    args: {
      items: [{
        id: 0,
        label: "Group 1",
        icon: "mdi-account"
      }, {
        id: 1,
        label: "Group 2"
      }, {
        id: 2,
        label: "Group 3"
      }, {
        id: 3,
        label: "Group 4",
        icon: "mdi-folder",
        parentId: 0
      }, {
        id: 4,
        label: "Group 5",
        parentId: 0
      }, {
        id: 5,
        label: "Group 6",
        parentId: 3
      }],
      value1: null,
      value2: ["0", "1", "2"],
      value3: "2",
      value4: "2"
    }
  },
  render: (args) => ({
    components: { FSTreeView, FSCol, FSIcon },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeView
        width="100%"
        :items="args.items"

      >
        <template
          #prepend="{ item }"
        >
          <FSIcon :icon="item.icon" />
        </template>
      </FSTreeView>
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeView
        :items="args.items"
      />
    </FSCol>\`
  })
}`,...(i=(o=e.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{e as Variations,R as __namedExportsOrder,Q as default};
