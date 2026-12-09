import{s}from"./iframe-CpDIKE2Z.js";import{F as i}from"./FSImageUI-C90yUoFo.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-aHYATYPz.js";import"./useBreakpoints-DKl2tYbW.js";import"./useColors-XCLOboem.js";import"./css-jWT5Crki.js";import"./color-BSsA12K0.js";import"./elevation-DDQ2H167.js";import"./VImg-B9p2f7Ku.js";import"./rounded-Bk_lWwAF.js";import"./transition-BWXIfkkm.js";import"./index-D8nFqSiv.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
