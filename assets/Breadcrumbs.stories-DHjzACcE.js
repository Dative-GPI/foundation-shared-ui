import{_ as i}from"./FSBreadcrumbs-uORx3xTQ.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-BnfpebKd.js";import"./useBreakpoints-CjVfPaIT.js";import"./useSlots-CBaAnHrY.js";import"./FSIcon-BvPbSLLd.js";import"./useColors-DMslDC7c.js";import"./css-BndYlxap.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./router-0hoWCn6U.js";import"./density-Ck3Cgj2J.js";import"./rounded-DRXG9ws9.js";import"./VDefaultsProvider-WoZXdPOe.js";const L={title:"Shared/Components/Breadcrumbs",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}},render:(a,{argTypes:d})=>({components:{FSBreadcrumbs:i},props:Object.keys(d),setup(){return{...a}},template:`
        <Breadcrumbs :items="args.items1" />
        <Breadcrumbs :items="args.items2" />
        <Breadcrumbs :items="args.items3" />
    `})},T=["Standard"];var t,s,r;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
  render: (args, { argTypes }) => ({
    components: { FSBreadcrumbs },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
        <Breadcrumbs :items="args.items1" />
        <Breadcrumbs :items="args.items2" />
        <Breadcrumbs :items="args.items3" />
    \`,
  })
}`,...(r=(s=e.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};export{e as Standard,T as __namedExportsOrder,L as default};
