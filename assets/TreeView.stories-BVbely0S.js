import{F as n}from"./FSTreeView-Dtr3tHUl.js";import{F as m}from"./FSIcon-CZJwt2jm.js";import{F as p}from"./FSCol-BbYZQNrG.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-lKGC1SNL.js";import"./useBreakpoints-8x5inhSQ.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./color-B7y0ijVh.js";import"./elevation-HIVNgnQq.js";import"./VList-BYB-nkog.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./border-DxkjDhO0.js";import"./density-D6dIbi6y.js";import"./rounded-ClCisKvx.js";import"./router-xr1CfVad.js";import"./variant-CfiBIABN.js";import"./index-Deb6ziTb.js";import"./size-uXDBcgdp.js";import"./VImg-D-mh1uH4.js";import"./index-C-jEX435.js";import"./VIcon-CVN2DWbN.js";import"./VDivider-dyDhLdS0.js";import"./VBtn-CgxPacH6.js";import"./group-8JIuoJiM.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./intersectionObserver-BzXSzSP9.js";import"./anchor-CvqH9JUs.js";import"./position-BAtZm6P0.js";import"./VProgressCircular-BFtFwPSB.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./VLabel-De0wznIc.js";import"./filter-B9jCR8Cm.js";const Q={title:"Shared/Components/TreeView",component:n,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:t=>({components:{FSTreeView:n,FSCol:p,FSIcon:m},props:Object.keys(t),setup(){return{...t}},template:`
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
