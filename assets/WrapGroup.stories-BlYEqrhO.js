import{F as n}from"./FSWrapGroup-N-tzfFVs.js";import{_ as i}from"./FSChip-BTfiKRa_.js";import"./iframe-BZsqeLBb.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-DHV7VP0K.js";import"./useColors-DeJ_VLVt.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSIcon-DWZ01_in.js";import"./FSSpan-DTzyEGSz.js";import"./useTextFonts-BkQTNUH_.js";import"./FSRow-vPS4VLa_.js";import"./FSCard-CncrDUIk.js";import"./FSRouterLink-CMJTjIuI.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";const I={title:"Shared/Components/Global/Containers/WrapGroup",component:n,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:n,FSChip:i},setup(){return{args:e}},template:`
      <FSWrapGroup
        v-bind="args"
      >
        <FSChip
          v-for="index in 25"
          :key="index"
          :label="'Item ' + index"
        />
      </FSWrapGroup>
    `})},E=["Default"];var t,o,p;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(p=(o=r.parameters)==null?void 0:o.docs)==null?void 0:p.source}}};export{r as Default,E as __namedExportsOrder,I as default};
