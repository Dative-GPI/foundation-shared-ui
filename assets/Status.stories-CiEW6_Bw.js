import{F as e}from"./FSStatus-BFLVD7e2.js";import"./iframe-DXtIDDGi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-C4Y7iaLs.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSRouterLink-CJmS8FXl.js";import"./useColors-DbidNPa-.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./FSChip-BCI4jIyS.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./FSSpan-Bp9Bjgpc.js";import"./useSlots-DAYNJ7Da.js";import"./FSText-CvrXZ9l8.js";import"./FSCol-Xbj7V-5e.js";import"./useDateFormat-TEzOQ1Eo.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSColor-CsumtYcT.js";import"./FSMenu-BgFzv8V8.js";import"./VMenu-CSooX7s1.js";import"./VOverlay-DX98QLj3.js";import"./easing-DY7PVvcf.js";import"./anchor-DI7QqZxQ.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./transition-9tt8Ko_E.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DtvWpDVb.js";import"./VDefaultsProvider-DH5p6Q02.js";const Q={title:"Shared/Components/Status",component:e,tags:["autodocs"],argTypes:{}},m={id:"testId",label:"testLabel",index:1,showDefault:!1},i={label:"testLabelValue",value:"70",unit:"°C",icon:"mdi-thermometer",color:"#E01515",sourceTimestamp:1726547886e3,enqueuedTimestamp:1726547952e3,processedTimestamp:1726547958156},t={args:{modelStatus:m,statusGroup:i,size:"32",padding:"8px"},render:(p,{argTypes:a})=>({components:{FSStatus:e},props:Object.keys(a),setup(){return{args:p}},template:`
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
