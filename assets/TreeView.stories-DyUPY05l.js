import{F as n}from"./FSTreeView-CicqYQGj.js";import{F as m}from"./FSIcon-CkifHRCh.js";import{F as p}from"./FSCol-CyS6Xbs4.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-C-W6Bz2o.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./color-Cc7hPuSA.js";import"./elevation-JLz0Qlkt.js";import"./VList-CvKz0kz8.js";import"./index-USpEXbTj.js";import"./transition-DHy3m992.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./border-B-xsIC4j.js";import"./density-CYCKSToe.js";import"./rounded-D8D6MXVY.js";import"./router-DjysLGqs.js";import"./variant-grU4c8dR.js";import"./index-udpLoWau.js";import"./size-BRtepytB.js";import"./VImg-BZ0w_P65.js";import"./index-9C63Hyvt.js";import"./VIcon-8GWb4HvZ.js";import"./VDivider-D-C-M01s.js";import"./VBtn-CyG6XtxQ.js";import"./group-qwIezQ_B.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./intersectionObserver-CUWXNr_f.js";import"./anchor-CrqI_jVN.js";import"./position-BvIKENM5.js";import"./VProgressCircular-CiEv4GLy.js";import"./VCheckboxBtn-CMBtrcwJ.js";import"./VSelectionControl-D97FYtT4.js";import"./VLabel-CHLyZ6U8.js";import"./filter-B0AExuV_.js";const Q={title:"Shared/Components/TreeView",component:n,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:t=>({components:{FSTreeView:n,FSCol:p,FSIcon:m},props:Object.keys(t),setup(){return{...t}},template:`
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
