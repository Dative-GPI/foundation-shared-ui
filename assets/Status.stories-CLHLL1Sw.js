import{F as p}from"./FSStatus-Ck5YgUfK.js";import"./iframe-BjKqRKjf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-QsgI82m7.js";import"./FSRow-db5Savue.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./FSRouterLink-DR1lI0mp.js";import"./useColors-8Q79w0Aq.js";import"./VProgressCircular-BM9FaBBs.js";import"./color-DQV-D7Li.js";import"./intersectionObserver-CnXGshdi.js";import"./size-Dz1OuoDj.js";import"./FSChip-BXXrSkAO.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./FSSpan-CptWd6s3.js";import"./useSlots-_VsQYTYt.js";import"./FSText-59EQn7HA.js";import"./FSCol-CCdNWctZ.js";import"./useDateFormat-k403Fmas.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BueGvVi8.js";import"./FSMenu-yUBNDhVp.js";import"./VMenu-DdrBH4Pw.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./anchor-yCZ_Od4W.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./transition-DYJ_HvHG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./VDefaultsProvider-p-48zu_S.js";const P={title:"Shared/Components/Status",component:p,tags:["autodocs"],argTypes:{}},a={id:"testId",label:"testLabel",index:1,showDefault:!1},m={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:a,statusGroup:m,size:"32",padding:"8px"},render:r=>({components:{FSStatus:p},props:Object.keys(r),setup(){return{args:r}},template:`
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
