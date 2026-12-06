import{F as p}from"./FSWrapGroup-Ccx_h4Fg.js";import{_ as i}from"./FSChip-DmNSvJV4.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-CKYINoUb.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./VSlideGroup-bvzmESIM.js";import"./index-BP3LWmJf.js";import"./group-Ccn3b0dJ.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./FSIcon-B99MOAiC.js";import"./FSSpan-DWR0FWec.js";import"./FSRow-CfxGF3lD.js";import"./FSCard-DPrAgtxq.js";import"./FSRouterLink-DdMVO48O.js";import"./VProgressCircular-By3910Lh.js";import"./intersectionObserver-B0Nx4cg7.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
      <FSWrapGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 25"
          :key="index"
          :label="'Item ' + index"
        />
      </FSWrapGroup>
    `})},I=["Default"];var t,o,n;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    width: "600px",
    height: "fit-content"
  },
  render: (args) => ({
    components: { FSWrapGroup, FSChip },
    setup() {
      return { args };
    },
    template: \`
      <FSWrapGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 25"
          :key="index"
          :label="'Item ' + index"
        />
      </FSWrapGroup>
    \`
  })
}`,...(n=(o=r.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{r as Default,I as __namedExportsOrder,D as default};
