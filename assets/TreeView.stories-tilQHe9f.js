import{F as i}from"./FSTreeView-C6uCB4uH.js";import{F as m}from"./FSIcon-BvPbSLLd.js";import{F as a}from"./FSCol-BisTvxip.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BpePMl0Q.js";import"./useBreakpoints-CjVfPaIT.js";import"./useColors-DMslDC7c.js";import"./css-BndYlxap.js";import"./color-CsOgBmzK.js";import"./elevation--aePn05g.js";import"./VList-DkBFUun_.js";import"./index-7Dv9tkVR.js";import"./transition-C8IOkPaZ.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./border-Dyg7DZSZ.js";import"./density-Ck3Cgj2J.js";import"./rounded-DRXG9ws9.js";import"./router-0hoWCn6U.js";import"./variant-BDAFCXz4.js";import"./index-CkJBgXCJ.js";import"./size-BQfbS-ay.js";import"./VImg-d5paW-Z_.js";import"./index-D-xfs-_K.js";import"./VIcon-Ctw1uxON.js";import"./VDivider-BIVBcdtM.js";import"./VBtn-DsOa8P18.js";import"./group-BB8kWo1e.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./intersectionObserver-BY0nEVbd.js";import"./anchor-DRO528L2.js";import"./position-DrIlzl13.js";import"./VProgressCircular-qEQFvE5y.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./VLabel-CkDZnaC1.js";import"./filter-9UjPSEHs.js";const R={title:"Shared/Components/TreeView",component:i,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:(n,{argTypes:p})=>({components:{FSTreeView:i,FSCol:a,FSIcon:m},props:Object.keys(p),setup(){return{...n}},template:`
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
