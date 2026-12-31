import{F as n}from"./FSWrapGroup-6_kgpUWQ.js";import{_ as i}from"./FSChip-G8ZJsiq2.js";import"./iframe-t61Uw_wq.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-BDyDb83v.js";import"./useColors-CDZmJYrK.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSIcon-CIeoubGq.js";import"./FSSpan-USu0kJ9F.js";import"./useTextFonts-DIJATcgw.js";import"./FSRow-COLt22nu.js";import"./FSCard-XBZ6n8AG.js";import"./FSRouterLink-DfAU4slr.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";const I={title:"Shared/Components/Global/Containers/WrapGroup",component:n,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:n,FSChip:i},setup(){return{args:e}},template:`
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
