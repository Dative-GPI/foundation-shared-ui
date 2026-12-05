import{F as p}from"./FSStatus-DQoM_Wuf.js";import"./iframe-gJb_tfno.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BptRxQKu.js";import"./FSRow-INmIKFdh.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSRouterLink-CFF_QY12.js";import"./useColors-Vs2IEe9j.js";import"./VProgressCircular-Cb6PuPBj.js";import"./color-BISg-wJ0.js";import"./intersectionObserver-84nt5_EF.js";import"./size-DClJ0Y2o.js";import"./FSChip-qFyukutj.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./FSSpan-aX1ONj3t.js";import"./useSlots-CBOFDV7Z.js";import"./FSText-BnJiFy9S.js";import"./FSCol-CRfJNEao.js";import"./useDateFormat-DMw78emP.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-BxaL22Eg.js";import"./FSMenu-rn-yDUnn.js";import"./VMenu-C7fjdsCe.js";import"./VOverlay-DUC-m3jl.js";import"./easing-DY7PVvcf.js";import"./anchor-CHd9m5zH.js";import"./lazy-D0lTZLJY.js";import"./router-Dmv4gmX-.js";import"./scopeId-UCw_jipm.js";import"./transition-Cn4y-kzG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKExEw-m.js";import"./VDefaultsProvider-Cc9yRZlY.js";const P={title:"Shared/Components/Status",component:p,tags:["autodocs"],argTypes:{}},a={id:"testId",label:"testLabel",index:1,showDefault:!1},m={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:a,statusGroup:m,size:"32",padding:"8px"},render:r=>({components:{FSStatus:p},props:Object.keys(r),setup(){return{args:r}},template:`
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
