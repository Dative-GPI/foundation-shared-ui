import{_ as i}from"./FSBreadcrumbs-BZXqjZWo.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-B4FaiMu-.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSIcon-VHWSg40z.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./router-DZE3r695.js";import"./density-CwoznOpw.js";import"./rounded-FgSGa9rN.js";import"./VDefaultsProvider-B9PItuzT.js";const L={title:"Shared/Components/Breadcrumbs",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}},render:(a,{argTypes:d})=>({components:{FSBreadcrumbs:i},props:Object.keys(d),setup(){return{...a}},template:`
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
