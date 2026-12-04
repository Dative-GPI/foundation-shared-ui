import{F as n}from"./FSTreeView-CKaUpcRA.js";import{F as m}from"./FSIcon-BJ6xlTRl.js";import{F as p}from"./FSCol-D0cfG9wp.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CDG58GE4.js";import"./useBreakpoints-jluQhiiN.js";import"./useColors-B7w7mNm3.js";import"./css-DRrVMwlv.js";import"./color-tFOZ4N26.js";import"./elevation-DRkgCbs_.js";import"./VList-BwrI6rR0.js";import"./index-CQnHMG20.js";import"./transition-CmB_j7Dq.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./border-cN0-EFWs.js";import"./density-BkucZmPB.js";import"./rounded-BWTlvFTj.js";import"./router-DDH90FhI.js";import"./variant-D_kav9zF.js";import"./index-V1uoEC5M.js";import"./size-7DzDip6s.js";import"./VImg-CSoXHrHq.js";import"./index-CuNRufVb.js";import"./VIcon-CP--Ny1S.js";import"./VDivider-Cnr9FD91.js";import"./VBtn-DczEtC81.js";import"./group-BZ-gnG0e.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./intersectionObserver-3urkT1sl.js";import"./anchor-DV1FndHI.js";import"./position-BvKAk2lv.js";import"./VProgressCircular-DwdRW7VI.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./VLabel-oNnt0eYQ.js";import"./filter-Dw9O-nCm.js";const Q={title:"Shared/Components/TreeView",component:n,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:t=>({components:{FSTreeView:n,FSCol:p,FSIcon:m},props:Object.keys(t),setup(){return{...t}},template:`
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
