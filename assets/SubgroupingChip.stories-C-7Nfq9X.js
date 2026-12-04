import{a as g,b as s}from"./properties-Qw-O9fbT.js";import{a9 as o}from"./iframe-B-aTjdgU.js";import{F as n}from"./FSSubgroupingChip-67cgx6mO.js";import{F as p}from"./FSChip-iwM-4Nnr.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-kYxhQpBa.js";import"./useBreakpoints-BUlwDCMl.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./FSRow-CA_gLnG8.js";import"./FSCard-BZg6SCzt.js";import"./FSRouterLink-qMGg9vPi.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";const N={title:"Shared/Components/SubgroupingChip",component:n,subcomponents:{FSChip:p},tags:["autodocs"],argTypes:{...s([p],n),...g(n)}},r={args:{groupingIcon:o[1].groupingIcon,groupingLabel:o[1].groupingLabel,groupingColor:o[1].groupingColor,icon:o[1].icon,label:o[1].label},render:a=>({components:{FSSubgroupingChip:n},setup(){return{args:a}},template:`
    <div style="display: flex; gap: 10px;">
      <FSSubgroupingChip
        v-bind="args"
      />
    </div>
    `})},P=["Default"];var i,t,e;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    groupingIcon: SUBGROUPINGS[1].groupingIcon,
    groupingLabel: SUBGROUPINGS[1].groupingLabel,
    groupingColor: SUBGROUPINGS[1].groupingColor,
    icon: SUBGROUPINGS[1].icon,
    label: SUBGROUPINGS[1].label
  },
  render: (args) => ({
    components: { FSSubgroupingChip },
    setup() {
      return { args }
    },
    template: \`
    <div style="display: flex; gap: 10px;">
      <FSSubgroupingChip
        v-bind="args"
      />
    </div>
    \`
  })
}`,...(e=(t=r.parameters)==null?void 0:t.docs)==null?void 0:e.source}}};export{r as Default,P as __namedExportsOrder,N as default};
