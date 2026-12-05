import{a9 as s}from"./iframe-CTGJ999y.js";import{F as i}from"./FSImageUI-BpqK-xlQ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-ByKUGuPb.js";import"./useBreakpoints-D8HUYyiC.js";import"./useColors-DMbWQhWE.js";import"./css-IlWIxs4w.js";import"./color-CrtKpKh_.js";import"./elevation-CHOzWQ59.js";import"./VImg-BhO_DhkL.js";import"./rounded-D3Z7T7lV.js";import"./transition-tS_9Udhu.js";import"./index-C1DMMsgz.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
