import{s}from"./iframe-DMYeYGUI.js";import{F as i}from"./FSImageUI-D3VA2eFa.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-CQtu96Rq.js";import"./useBreakpoints-BF_J-0dC.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./color-pvObJoDH.js";import"./elevation-yPmQR0yC.js";import"./VImg-DJXOUpAT.js";import"./rounded-BH-_3Qwa.js";import"./transition-DgG61vSp.js";import"./index-ChzSqQ1s.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
