import{F as p}from"./FSStatus-D7JRFzpZ.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSChip-BCOKph1p.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSText-BQXKAHto.js";import"./FSCol-BbYZQNrG.js";import"./useDateFormat-Cvbeu5Fd.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-DzmZQXTj.js";import"./FSMenu-CGkEZsSB.js";import"./VMenu-D1pjVpoz.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";const P={title:"Shared/Components/Status",component:p,tags:["autodocs"],argTypes:{}},a={id:"testId",label:"testLabel",index:1,showDefault:!1},m={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:a,statusGroup:m,size:"32",padding:"8px"},render:r=>({components:{FSStatus:p},props:Object.keys(r),setup(){return{args:r}},template:`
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
