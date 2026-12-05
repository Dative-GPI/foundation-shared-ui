import{F as p}from"./FSWrapGroup-BIfx22VH.js";import{_ as i}from"./FSChip-ChgWd6e6.js";import"./iframe-De564Lvy.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-BcFBxyLv.js";import"./useColors-BWhAc6hj.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./VSlideGroup-C7jIwNI5.js";import"./index-VQR60qMC.js";import"./group-ChN9oS04.js";import"./VIcon-CSI-R79Y.js";import"./color-Dew67lZ5.js";import"./size-DwV3e8PF.js";import"./VSlideGroupItem-BS6uoQCK.js";import"./FSIcon-jJ3SMmGH.js";import"./FSSpan-NdrW4Ufv.js";import"./FSRow-Bc1yQcyV.js";import"./FSCard-Czht5O4F.js";import"./FSRouterLink-DPG4bpex.js";import"./VProgressCircular-BLQwFda8.js";import"./intersectionObserver-CGOawXOz.js";const D={title:"Shared/Components/Global/Containers/WrapGroup",component:p,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:p,FSChip:i},setup(){return{args:e}},template:`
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
