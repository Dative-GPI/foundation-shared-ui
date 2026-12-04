import{_ as a}from"./FSBreadcrumbs-BM3paeUa.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-C9ZQ8dZv.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./FSIcon-CR-ALsl0.js";import"./useColors-aktergZq.js";import"./css-Bz4_iJT-.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./router-_AjY-pdN.js";import"./density-DyGLdfAA.js";import"./rounded-D6dLEKrX.js";import"./VDefaultsProvider-DUeChZyb.js";const y={title:"Shared/Components/Breadcrumbs",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}},render:e=>({components:{FSBreadcrumbs:a},props:Object.keys(e),setup(){return{...e}},template:`
        <Breadcrumbs :items="args.items1" />
        <Breadcrumbs :items="args.items2" />
        <Breadcrumbs :items="args.items3" />
    `})},L=["Standard"];var s,r,i;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    args: {
      items1: [
        { title: "First (clickable)", disabled: false, to: "/first" },
        { title: "Second (disabled)", disabled: true },
        { title: "Third (clickable)", disabled: false, to: "/third" },
        { title: "Last (active)", disabled: true }
      ],
      items2: [
        { title: "First",  disabled: false, to: "/first" },
        { title: "Second", disabled: true },
        { title: "Last with a really long name", disabled: true }
      ],
      items3: [
        { title: "First", disabled: false, to: "/first" },
        { title: "Second with a really long name", disabled: true },
        { title: "Last", disabled: true }
      ]
    }
  },
  render: (args) => ({
    components: { FSBreadcrumbs },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
        <Breadcrumbs :items="args.items1" />
        <Breadcrumbs :items="args.items2" />
        <Breadcrumbs :items="args.items3" />
    \`,
  })
}`,...(i=(r=t.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{t as Standard,L as __namedExportsOrder,y as default};
