import{F as p}from"./FSWrapGroup-BZ0pGfKS.js";import{_ as i}from"./FSChip-D3WoAPdO.js";import"./iframe-BH4-ANPI.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-DXLDqfrS.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSIcon-BychSWsL.js";import"./FSSpan-BL9yI-eD.js";import"./FSRow-CYsqV3ei.js";import"./FSCard-BXDuTvED.js";import"./FSRouterLink-E2Jh4vVX.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
