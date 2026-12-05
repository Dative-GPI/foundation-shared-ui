import{F as p}from"./FSStatus-BH6ZqxnO.js";import"./iframe-ChWg1bO0.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-B5u5-E6q.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSRouterLink-CF3ryPgf.js";import"./useColors-is7B3m9j.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./color-D4e_dZpm.js";import"./intersectionObserver-D-TFQjrw.js";import"./size-CngttphG.js";import"./FSChip-DrfLA5R1.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSText-jFLrOBk9.js";import"./FSCol-COe1NFk4.js";import"./useDateFormat-iX-7WsXn.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DvN_v3g9.js";import"./FSMenu-CLYeDHJp.js";import"./VMenu-Bxg0CHHZ.js";import"./VOverlay-BWkKAeCC.js";import"./easing-DY7PVvcf.js";import"./anchor-CQZdfAWC.js";import"./lazy-BBSqAJOU.js";import"./router-3JlcL8q3.js";import"./scopeId-Dxhno8kZ.js";import"./transition-DD5wxsg9.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BGdvd8qK.js";import"./VDefaultsProvider-C3GIxot4.js";const P={title:"Shared/Components/Status",component:p,tags:["autodocs"],argTypes:{}},a={id:"testId",label:"testLabel",index:1,showDefault:!1},m={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:a,statusGroup:m,size:"32",padding:"8px"},render:r=>({components:{FSStatus:p},props:Object.keys(r),setup(){return{args:r}},template:`
      <FSStatus 
        :modelStatus="args.modelStatus" 
        :statusGroup="args.statusGroup" 
        :size="args.size"
        :padding="args.padding"
      />`})},Q=["Default"];var o,s,e;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    modelStatus: modelStatus,
    statusGroup: statusGroup,
    size: '32',
    padding: '8px',
  },
  render: (args) => ({
    components: { FSStatus },
    props: Object.keys(args),
    setup() {
      return { args };
    },
    template: \`
      <FSStatus 
        :modelStatus="args.modelStatus" 
        :statusGroup="args.statusGroup" 
        :size="args.size"
        :padding="args.padding"
      />\`
  })
}`,...(e=(s=t.parameters)==null?void 0:s.docs)==null?void 0:e.source}}};export{t as Default,Q as __namedExportsOrder,P as default};
