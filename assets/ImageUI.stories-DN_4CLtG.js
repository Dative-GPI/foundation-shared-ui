import{s}from"./iframe-CZvzSczF.js";import{F as i}from"./FSImageUI-CiJJfBQH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-D0ChSUP8.js";import"./useBreakpoints-BcnbFaOV.js";import"./useColors-DzcpmsPr.js";import"./css-Cv83MFiy.js";import"./color-GuHiTvfA.js";import"./elevation-BYBJa_Vl.js";import"./VImg-COb_6i_p.js";import"./rounded-DFOzOPj2.js";import"./transition-DUqF5qpf.js";import"./index-Bfo5ZDnN.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
