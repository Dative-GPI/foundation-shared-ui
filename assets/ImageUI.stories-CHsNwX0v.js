import{s}from"./iframe-N_eZX91G.js";import{F as i}from"./FSImageUI-DwTwK_h7.js";import"./preload-helper-Dp1pzeXC.js";import"./FSLoader-Bi3O1pRM.js";import"./useBreakpoints-YVsobryZ.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./color-CcxwSv-O.js";import"./elevation-Bc4__Yqa.js";import"./VImg-CaTLa4no.js";import"./rounded-sbOa14q5.js";import"./transition-CSCRBuTx.js";import"./index-B9wc0nUu.js";s();const{expect:e,fn:m,waitFor:p}=__STORYBOOK_MODULE_TEST__,C={title:"Shared/Components/ImageUI",component:i,tags:["autodocs"]},r={args:{source:"/not-an-image.png",width:120,height:80,onError:m()},play:async({args:o})=>{await p(()=>e(o.onError).toHaveBeenCalled()),await e(o.onError).toHaveBeenCalledTimes(1)}},S=["LoadErrorEmitsOnce"];var t,a,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
