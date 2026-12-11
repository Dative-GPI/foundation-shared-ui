import{s}from"./iframe-DYrOfB0-.js";import{F as i}from"./FSImageUI-C492ylpT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-FzBjhKub.js";import"./useBreakpoints-By5wChpW.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./color-CDLOe4ns.js";import"./elevation-DyyD9Et5.js";import"./VImg-DWjBSeFs.js";import"./rounded-CH54MlZ8.js";import"./transition-BBC3DTGV.js";import"./index-BAgk6rcu.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{r as LoadErrorEmitsOnce,S as __namedExportsOrder,C as default};
