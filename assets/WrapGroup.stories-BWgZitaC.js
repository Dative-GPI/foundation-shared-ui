import{F as p}from"./FSWrapGroup-BX7fND-5.js";import{_ as i}from"./FSChip-kcyIS3CE.js";import"./iframe-CqaQTXhi.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-j8gPBmhn.js";import"./useColors-CW83VpO0.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSIcon-BsqnJI98.js";import"./FSSpan-Cigt6HQ5.js";import"./FSRow-KyG-G4t4.js";import"./FSCard-DJEuwrFk.js";import"./FSRouterLink-Bcec8x0Q.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
