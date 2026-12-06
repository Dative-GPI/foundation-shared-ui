import{F as p}from"./FSWrapGroup-DkcWTcv6.js";import{_ as i}from"./FSChip-BlV3PeKC.js";import"./iframe-DoguCnDT.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-ByY0l9lo.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./useBreakpoints-COo5Tgpo.js";import"./VSlideGroup-BUaxQa5H.js";import"./index-cQ2iVleI.js";import"./group-Cc6IgI2Q.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSIcon-nyFs8vn8.js";import"./FSSpan-BeejNnHE.js";import"./FSRow-Co8OG1sE.js";import"./FSCard-rCJyisEe.js";import"./FSRouterLink-T9G6uijv.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
