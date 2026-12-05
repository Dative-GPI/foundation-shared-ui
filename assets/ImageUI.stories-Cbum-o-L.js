import{a7 as s}from"./iframe-BZxavCRf.js";import{F as i}from"./FSImageUI-C3jRlVh-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CMqd1ENa.js";import"./useBreakpoints-Tne4Lq1B.js";import"./useColors-BLLxtA7t.js";import"./css-E5CjE1ac.js";import"./color-C9_cIWFp.js";import"./elevation-M7cRaBQE.js";import"./VImg-CaiQLn-k.js";import"./rounded-DOIC99Ya.js";import"./transition-xNGgt7aB.js";import"./index-BBa1aQ21.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
