import{F as p}from"./FSWrapGroup-C9vVX5iy.js";import{_ as i}from"./FSChip-B7eQfLt6.js";import"./iframe-B8YepOro.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-CRV3_pPB.js";import"./useColors-B6TlYfGH.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./VSlideGroup-BvOfKodl.js";import"./index-D66PGx9_.js";import"./group-CxM5OJRx.js";import"./VIcon-D-RiFyjn.js";import"./color-CUj4VDfd.js";import"./size-CamllrmH.js";import"./VSlideGroupItem-CCTkl_Ut.js";import"./FSIcon-DKZEoRu2.js";import"./FSSpan-CziVWfZl.js";import"./FSRow-CiLrY2wG.js";import"./FSCard-CLFG7mfo.js";import"./FSRouterLink-DGi3i_jk.js";import"./VProgressCircular-DlpKDaJe.js";import"./intersectionObserver-A8LIiICj.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
