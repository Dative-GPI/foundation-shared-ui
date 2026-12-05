import{F as p}from"./FSWrapGroup-CxBGpwUu.js";import{_ as i}from"./FSChip-DlmMPXku.js";import"./iframe-D-Lm1ZSB.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-CGiAkX1m.js";import"./useColors-7DlMpR-s.js";import"./css-WAlZBjis.js";import"./useBreakpoints-BDWaL2c-.js";import"./VSlideGroup-DX8KDi6W.js";import"./index-DTDTfZix.js";import"./group-D50vDqz0.js";import"./VIcon-Ni5f6OF3.js";import"./color-Dn05MXIw.js";import"./size-DpIwAbtt.js";import"./VSlideGroupItem-BP5S6Thj.js";import"./FSIcon-3DroAcs3.js";import"./FSSpan-D1Gg2fZl.js";import"./FSRow-BbuXmPKh.js";import"./FSCard-BGN562bP.js";import"./FSRouterLink-fvZvQwqw.js";import"./VProgressCircular-2GgbkSvj.js";import"./intersectionObserver-Dh3z5og5.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
