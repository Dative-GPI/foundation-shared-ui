import{a as g,b as s}from"./properties-Qw-O9fbT.js";import{a9 as o}from"./iframe-D8phHAxG.js";import{F as n}from"./FSSubgroupingChip-Bdiw4cNx.js";import{F as p}from"./FSChip-BCOKph1p.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CZJwt2jm.js";import"./useBreakpoints-8x5inhSQ.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSRow-DNEYkt72.js";import"./FSCard-D6zrEzCn.js";import"./FSRouterLink-BSVYE6Pe.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";const N={title:"Shared/Components/SubgroupingChip",component:n,subcomponents:{FSChip:p},tags:["autodocs"],argTypes:{...s([p],n),...g(n)}},r={args:{groupingIcon:o[1].groupingIcon,groupingLabel:o[1].groupingLabel,groupingColor:o[1].groupingColor,icon:o[1].icon,label:o[1].label},render:a=>({components:{FSSubgroupingChip:n},setup(){return{args:a}},template:`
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
