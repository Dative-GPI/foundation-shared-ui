import{F as n}from"./FSTreeView-IjsYunH0.js";import{F as m}from"./FSIcon-CR-ALsl0.js";import{F as p}from"./FSCol-B4lut_Yk.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-ofnKdx29.js";import"./useBreakpoints-ShZ6aliv.js";import"./useColors-aktergZq.js";import"./css-Bz4_iJT-.js";import"./color-DsfGJZ6Z.js";import"./elevation-B7lIuU2x.js";import"./VList-vGoe1JmS.js";import"./index-CWwdxThY.js";import"./transition-lEJicoeG.js";import"./VDefaultsProvider-DUeChZyb.js";import"./border-blijoKr6.js";import"./density-DyGLdfAA.js";import"./rounded-D6dLEKrX.js";import"./router-_AjY-pdN.js";import"./variant-Bl43epWL.js";import"./index-BzPQW7Tv.js";import"./size-DTposuRR.js";import"./VImg-DHf39lJ6.js";import"./index-CWr6aFMC.js";import"./VIcon-B6Rfdn3W.js";import"./VDivider-BeWeXihX.js";import"./VBtn-BA26REih.js";import"./group-nORMLEI4.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./intersectionObserver-R5_4huu0.js";import"./anchor-DhP_U-tY.js";import"./position-D11EMko2.js";import"./VProgressCircular-DMX7k46v.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./VLabel-DEzKMAP_.js";import"./filter-DZjedC0t.js";const Q={title:"Shared/Components/TreeView",component:n,tags:["autodocs"],argTypes:{}},e={args:{args:{items:[{id:0,label:"Group 1",icon:"mdi-account"},{id:1,label:"Group 2"},{id:2,label:"Group 3"},{id:3,label:"Group 4",icon:"mdi-folder",parentId:0},{id:4,label:"Group 5",parentId:0},{id:5,label:"Group 6",parentId:3}],value1:null,value2:["0","1","2"],value3:"2",value4:"2"}},render:t=>({components:{FSTreeView:n,FSCol:p,FSIcon:m},props:Object.keys(t),setup(){return{...t}},template:`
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
