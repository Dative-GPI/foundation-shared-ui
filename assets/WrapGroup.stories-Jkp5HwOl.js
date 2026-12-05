import{F as p}from"./FSWrapGroup-B_k_hfdr.js";import{_ as i}from"./FSChip-DrfLA5R1.js";import"./iframe-ChWg1bO0.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-DBH3ABeW.js";import"./useColors-is7B3m9j.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./VSlideGroup-DsiII2Cc.js";import"./index-rGAyaoUO.js";import"./group-DT13Ga8j.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSIcon-Bp3sTx73.js";import"./FSSpan-77fyAZvC.js";import"./FSRow-BXp5ti0G.js";import"./FSCard-B5u5-E6q.js";import"./FSRouterLink-CF3ryPgf.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
