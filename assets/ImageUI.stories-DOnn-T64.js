import{s}from"./iframe-Dq1Ehh4q.js";import{F as i}from"./FSImageUI-DI8j9GSZ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-C8EXawyW.js";import"./useBreakpoints-DSuMSXmM.js";import"./useColors-DxKxWZRM.js";import"./css-B9V64UKu.js";import"./color-C6JC4OL3.js";import"./elevation-DRsS3IpH.js";import"./VImg-B1d_uma7.js";import"./rounded-BXJJwnBn.js";import"./transition-CRPs7TJ0.js";import"./index-DR_ZhA5S.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
