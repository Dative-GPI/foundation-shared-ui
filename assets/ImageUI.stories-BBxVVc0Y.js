import{a7 as s}from"./iframe-De564Lvy.js";import{F as i}from"./FSImageUI-Dgmh9Lc-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-oAg19riV.js";import"./useBreakpoints-B_yvx5Ag.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./color-Dew67lZ5.js";import"./elevation-CXA75yB2.js";import"./VImg-CaNpXLnj.js";import"./rounded-CAyt5aWE.js";import"./transition-CF66bC4x.js";import"./index-3iFR3_JY.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    source: "/not-an-image.png",
    width: 120,
    height: 80,
    onError: fn()
  },
  play: async ({ args }) => {
    await waitFor(() => expect(args.onError).toHaveBeenCalled());
    await expect(args.onError).toHaveBeenCalledTimes(1);
  }
}`,...(n=(t=r.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};export{r as LoadErrorEmitsOnce,S as __namedExportsOrder,C as default};
