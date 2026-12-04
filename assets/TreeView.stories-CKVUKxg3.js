import{F as i}from"./FSTreeView-DCkYVkRi.js";import{F as m}from"./FSIcon-VHWSg40z.js";import{F as a}from"./FSCol-DsQBcOF1.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-B5BUhDEP.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./color-D0naL10Y.js";import"./elevation-ElXkXt10.js";import"./VList-BtsohZTT.js";import"./index-BKzF_qPE.js";import"./transition-D8CuXEPr.js";import"./VDefaultsProvider-B9PItuzT.js";import"./border-ehC9FR05.js";import"./density-CwoznOpw.js";import"./rounded-FgSGa9rN.js";import"./router-DZE3r695.js";import"./variant-D0RrrqNC.js";import"./index-CMzvHKHp.js";import"./size-CIMC8sfB.js";import"./VImg-NchEJ6yF.js";import"./index-B8NMjeEA.js";import"./VIcon-cOSes0AN.js";import"./VDivider-B8gh4fHe.js";import"./VBtn-D-LhJ3dz.js";import"./group-DfpjW3zB.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./anchor-BH1qGRT6.js";import"./position-DEQ_0uLx.js";import"./VProgressCircular-C_aG1KR6.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./VLabel-ClZrJ-dm.js";import"./filter-DiBv2Dzq.js";const R={title:"Shared/Components/TreeView",component:i,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:(n,{argTypes:p})=>({components:{FSTreeView:i,FSCol:a,FSIcon:m},props:Object.keys(p),setup(){return{...n}},template:`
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
