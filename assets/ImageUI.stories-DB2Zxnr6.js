import{s}from"./iframe-QyqT_2C4.js";import{F as i}from"./FSImageUI-DsRk8HYl.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-DsjCr_XA.js";import"./useBreakpoints-DNvbRGDk.js";import"./useColors-ZRmFGePm.js";import"./css-1aRicoCy.js";import"./color-D9QnzjdJ.js";import"./elevation-BoErLJ_a.js";import"./VImg-fqzqBs6j.js";import"./rounded-DV--YyXZ.js";import"./transition-CjAUwc8X.js";import"./index-7uazTp-I.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
