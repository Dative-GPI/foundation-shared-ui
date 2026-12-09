import{F as p}from"./FSWrapGroup-BfNYhfLG.js";import{_ as i}from"./FSChip-CDaO-Jfo.js";import"./iframe-CpDIKE2Z.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-DX8zQT0g.js";import"./useColors-XCLOboem.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSIcon-Cv5b5_mw.js";import"./FSSpan-BxheYAw6.js";import"./FSRow-D5S1YHua.js";import"./FSCard-Ds5lcq4K.js";import"./FSRouterLink-Dks8Xst3.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
