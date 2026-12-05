import{a as g,b as s}from"./properties-Qw-O9fbT.js";import{a9 as o}from"./iframe-DRYd8-rE.js";import{F as n}from"./FSSubgroupingChip-g8JCGNGf.js";import{_ as p}from"./FSChip-BHkg_JYW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CKa2dZht.js";import"./useBreakpoints-BMjyCyED.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./VIcon-FY4CLpxi.js";import"./color-CwN6KGm-.js";import"./size-CUGKKYUk.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSRow-C30c82we.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";const N={title:"Shared/Components/SubgroupingChip",component:n,subcomponents:{FSChip:p},tags:["autodocs"],argTypes:{...s([p],n),...g(n)}},r={args:{groupingIcon:o[1].groupingIcon,groupingLabel:o[1].groupingLabel,groupingColor:o[1].groupingColor,icon:o[1].icon,label:o[1].label},render:a=>({components:{FSSubgroupingChip:n},setup(){return{args:a}},template:`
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
