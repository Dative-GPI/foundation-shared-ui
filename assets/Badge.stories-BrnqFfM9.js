import{s as g}from"./iframe-BZsqeLBb.js";import{F as r}from"./FSBadge-C-Jx8KoZ.js";import{_ as B}from"./FSIcon-DWZ01_in.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DeJ_VLVt.js";import"./color-BCnpn5Lp.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./transition-C0CBrYGi.js";import"./VIcon-Ca1xMDHy.js";import"./size-CEsXzqhL.js";import"./useBreakpoints-Bqv-NghI.js";import"./css-BAeeQ7f6.js";g();const{expect:s}=__STORYBOOK_MODULE_TEST__,b={title:"Shared/Components/Badge",component:r,tags:["autodocs"],render:t=>({components:{FSBadge:r,FSIcon:B},setup(){return{args:t}},template:`
      <FSBadge v-bind="args">
        <FSIcon size="l">mdi-wifi</FSIcon>
      </FSBadge>
    `})},e={args:{content:"3"},play:async({canvas:t})=>{await s(t.getByRole("status")).toHaveTextContent("3")}},a={args:{dot:!0},play:async({canvas:t})=>{await s(t.getByRole("status")).toBeVisible(),await s(t.getByRole("status")).toHaveTextContent("")}},o={args:{},play:async({canvas:t})=>{await s(t.queryByRole("status")).toBeNull()}},E=["Default","Dot","Hidden"];var n,c,p;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    content: "3"
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("3");
  }
}`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var i,m,u;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    dot: true
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("status")).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("");
  }
}`,...(u=(m=a.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var l,d,y;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {},
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("status")).toBeNull();
  }
}`,...(y=(d=o.parameters)==null?void 0:d.docs)==null?void 0:y.source}}};export{e as Default,a as Dot,o as Hidden,E as __namedExportsOrder,b as default};
