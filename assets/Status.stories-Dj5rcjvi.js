import{F as e}from"./FSStatus-BpsDKBY1.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./useColors-DMslDC7c.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./FSChip-BMRSMPT4.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSText-BTB6CV5U.js";import"./FSCol-BisTvxip.js";import"./useDateFormat-BvjdjJ-Q.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-Bg6z1PN6.js";import"./FSMenu-Bew_QLX1.js";import"./VMenu-CNL8KkVA.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";const Q={title:"Shared/Components/Status",component:e,tags:["autodocs"],argTypes:{}},m={id:"testId",label:"testLabel",index:1,showDefault:!1},i={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:m,statusGroup:i,size:"32",padding:"8px"},render:(p,{argTypes:a})=>({components:{FSStatus:e},props:Object.keys(a),setup(){return{args:p}},template:`
      <FSStatus 
        :modelStatus="args.modelStatus" 
        :statusGroup="args.statusGroup" 
        :size="args.size"
        :padding="args.padding"
      />`})},R=["Default"];var r,s,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    modelStatus: modelStatus,
    statusGroup: statusGroup,
    size: '32',
    padding: '8px',
  },
  render: (args, { argTypes }) => ({
    components: { FSStatus },
    props: Object.keys(argTypes),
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
}`,...(o=(s=t.parameters)==null?void 0:s.docs)==null?void 0:o.source}}};export{t as Default,R as __namedExportsOrder,Q as default};
