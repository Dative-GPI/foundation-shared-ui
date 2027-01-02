import{F as n}from"./FSWrapGroup-DaM_tMpK.js";import{_ as i}from"./FSChip-ppL4h7T0.js";import"./iframe-DMYeYGUI.js";import"./preload-helper-Dp1pzeXC.js";import"./useSlots-B3T6hWKP.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSIcon-BOJAtHr8.js";import"./FSSpan-x0yq0j6-.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSRow-C_o03QhH.js";import"./FSCard-BT4pBvj7.js";import"./FSRouterLink-BAtKjC-j.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";const I={title:"Shared/Components/Global/Containers/WrapGroup",component:n,tags:["autodocs"],argTypes:{width:{control:"text"},height:{control:"text"}}},r={args:{width:"600px",height:"fit-content"},render:e=>({components:{FSWrapGroup:n,FSChip:i},setup(){return{args:e}},template:`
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
