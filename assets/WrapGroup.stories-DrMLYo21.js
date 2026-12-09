import{F as p}from"./FSWrapGroup-DSPKyUYq.js";import{_ as i}from"./FSChip-BMj5a5DP.js";import"./iframe-BuabV4aR.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-CXGi5-BT.js";import"./useColors-Bp5teqI9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSIcon-L7xyclwD.js";import"./FSSpan-P1VVDxmF.js";import"./FSRow-YYPS-wX9.js";import"./FSCard-3HVhtEPx.js";import"./FSRouterLink-DpY-GFvn.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
