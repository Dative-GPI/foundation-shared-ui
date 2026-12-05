import{a7 as s}from"./iframe-D-Lm1ZSB.js";import{F as i}from"./FSImageUI-Ov-nNBS7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CEftw9S3.js";import"./useBreakpoints-BDWaL2c-.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./color-Dn05MXIw.js";import"./elevation-fU45MskV.js";import"./VImg-iUNtCste.js";import"./rounded-CtzIO5kl.js";import"./transition-oDenVfbm.js";import"./index-DmbtDRSw.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
