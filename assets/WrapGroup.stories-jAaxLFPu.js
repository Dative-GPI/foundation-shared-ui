import{F as p}from"./FSWrapGroup-CvBK7AfS.js";import{_ as i}from"./FSChip-CNaj_ph8.js";import"./iframe-m08o5kpZ.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-BVLtknpd.js";import"./useColors-VFE5FEy3.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./VSlideGroup-BexqpcJi.js";import"./index-CUJJFIT2.js";import"./group-B6tj1D2u.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSIcon--LO4mLZP.js";import"./FSSpan-DvAfbAg3.js";import"./FSRow-B-YPupWd.js";import"./FSCard-DX_IczFk.js";import"./FSRouterLink-B5YKTMa9.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
