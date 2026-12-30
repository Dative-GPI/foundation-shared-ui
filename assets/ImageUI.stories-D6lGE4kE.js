import{s}from"./iframe-CkBeCRg1.js";import{F as i}from"./FSImageUI-Dblg55ql.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-KN3S_Lf-.js";import"./useBreakpoints-BTX2vj2k.js";import"./useColors-DXDGzb1e.js";import"./css-BsKJOKfv.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./VImg-iqPmkQz6.js";import"./rounded-5pa_Yr3u.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
