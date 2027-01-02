import{s as g}from"./iframe-DE0PSNpF.js";import{F as r}from"./FSBadge-jx38D_le.js";import{_ as B}from"./FSIcon-D691SAmY.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-Fl1lmcuN.js";import"./color-CSCN9iko.js";import"./location-BbSjO5nV.js";import"./anchor-BSGtnJlr.js";import"./rounded-DdyJDo-i.js";import"./transition-CCN_XYGc.js";import"./VIcon-BtfoQ3Lm.js";import"./size-_Zvqg3hZ.js";import"./useBreakpoints-C6_F8sBy.js";import"./css-Vx_gdQ6_.js";g();const{expect:s}=__STORYBOOK_MODULE_TEST__,b={title:"Shared/Components/Badge",component:r,tags:["autodocs"],render:t=>({components:{FSBadge:r,FSIcon:B},setup(){return{args:t}},template:`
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
