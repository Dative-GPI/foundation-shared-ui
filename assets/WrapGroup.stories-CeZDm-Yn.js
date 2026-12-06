import{F as p}from"./FSWrapGroup-CeDj17yL.js";import{_ as i}from"./FSChip-DzyGKkcv.js";import"./iframe-Duwswhw1.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-vaak-Ik_.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSIcon-BQceSjse.js";import"./FSSpan-CqXvgxxs.js";import"./FSRow-CyEp6LcL.js";import"./FSCard-Q5nX02Yp.js";import"./FSRouterLink-BGcZDD54.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
