import{s}from"./iframe-CKilQI4c.js";import{F as i}from"./FSImageUI-DnGkkkGK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CmsDb6Yu.js";import"./useBreakpoints-DTbx8TBI.js";import"./useColors-CFEi0U2U.js";import"./css-CACgQNej.js";import"./color-BRfzNRlU.js";import"./elevation-C_WM1T65.js";import"./VImg-Bt9np9iF.js";import"./rounded-BtzQ90Ch.js";import"./transition-BdvIprwd.js";import"./index-gWD5sSY8.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
