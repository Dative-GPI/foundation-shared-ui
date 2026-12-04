import{F as i}from"./FSTreeView-B3huDH9i.js";import{F as m}from"./FSIcon-DgFNltrl.js";import{F as a}from"./FSCol-Xbj7V-5e.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BTXtLmr3.js";import"./useBreakpoints-NU2m1vFX.js";import"./useColors-DbidNPa-.js";import"./css-J5INed-7.js";import"./color-CiZNKEHW.js";import"./elevation-BvyDh-WW.js";import"./VList-BngKTfiz.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./border-BfjkqN4K.js";import"./density-DjRrwrpK.js";import"./rounded-CS5t-qw8.js";import"./router-CtsEK4aj.js";import"./variant-CHfqLUYb.js";import"./index-Dphu82nd.js";import"./size-BYy0uziP.js";import"./VImg-D62Dk3q8.js";import"./index-Cb9y5HRs.js";import"./VIcon-CWz0YBAd.js";import"./VDivider-2ctvbiWL.js";import"./VBtn-DLe-xWoa.js";import"./group-CNg0JH4X.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./intersectionObserver-DE_1t0jw.js";import"./anchor-DI7QqZxQ.js";import"./position-sG3bcYow.js";import"./VProgressCircular-C78jtxRu.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./VLabel-rvESlPiW.js";import"./filter-CH2Jx9Qy.js";const R={title:"Shared/Components/TreeView",component:i,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:(n,{argTypes:p})=>({components:{FSTreeView:i,FSCol:a,FSIcon:m},props:Object.keys(p),setup(){return{...n}},template:`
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
    </FSCol>`})},U=["Variations"];var t,r,o;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSTreeView, FSCol, FSIcon },
    props: Object.keys(argTypes),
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
}`,...(o=(r=e.parameters)==null?void 0:r.docs)==null?void 0:o.source}}};export{e as Variations,U as __namedExportsOrder,R as default};
