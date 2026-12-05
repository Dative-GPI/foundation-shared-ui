import{a9 as s}from"./iframe-BWkz3moe.js";import{F as i}from"./FSImageUI-D4q3SFyX.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Cj_cPNHi.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./color-DNw7zZea.js";import"./elevation-BXbr4dMt.js";import"./VImg-l5EkgzGt.js";import"./rounded-E0l9Ck73.js";import"./transition-Du38m7OC.js";import"./index-Bd-Te2RF.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
