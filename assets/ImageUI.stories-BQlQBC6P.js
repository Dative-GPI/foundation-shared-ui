import{a7 as s}from"./iframe-m08o5kpZ.js";import{F as i}from"./FSImageUI-DAplvla-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-BV6nlvdH.js";import"./useBreakpoints-DJoKUrd3.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./color-0cJ2hAOZ.js";import"./elevation-17sRFhIL.js";import"./VImg-CzW4H3h-.js";import"./rounded-Cm2f7gqg.js";import"./transition-CFNV2pCy.js";import"./index-gl0j5S3a.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var a,t,n;r.parameters={...r.parameters,docs:{...(a=r.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
