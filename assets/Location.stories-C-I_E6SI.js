import{F as s}from"./FSTile-ho6pHa8E.js";import{F as i}from"./FSLocationTileUI-F47zJt2k.js";import"./iframe-Bg2LHfbk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BnBuM8J3.js";import"./FSRow-BXcZH9Yg.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSCheckbox-CuBZTVlv.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./FSCol-B-fQlsqm.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./FSEntityCountBadge-8HOsRcIl.js";import"./FSColor-BqaC5ANw.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VImg-B8O2Rfkt.js";import"./rounded-uxzZ7CDI.js";import"./index-CeMmhNdC.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";const oo={title:"Shared/Components/Tiles/Location",component:i,subcomponents:{FSTile:s},tags:["autodocs"],argTypes:{color:{control:"color"},height:{control:"number"},width:{control:"number"}}},o={render:n=>({components:{FSLocationTileUI:i},setup(){return{args:n}},template:`
      <FSLocationTileUI
        :label="args.label"
        :code="args.code"
        :address="args.address"
        :color="args.color"
        :icon="args.icon"
        :deviceCount="args.deviceCount"
        :width="args.width"
        :height="args.height"
        :singleSelect="args.singleSelect"
        :selected="args.selected"
        :modelValue="args.modelValue"
      />
    `}),args:{label:"Location test 2",code:"location-test-code-long-format-with-description",color:"#9F2424",icon:"mdi-cog",deviceCount:1,address:"50 rue des Vignes, 75000 Paris",width:418,height:140,singleSelect:!1,modelValue:!1}},eo=["Default"];var e,t,r;o.parameters={...o.parameters,docs:{...(e=o.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSLocationTileUI },
    setup() {
      return { args };
    },
    template: \`
      <FSLocationTileUI
        :label="args.label"
        :code="args.code"
        :address="args.address"
        :color="args.color"
        :icon="args.icon"
        :deviceCount="args.deviceCount"
        :width="args.width"
        :height="args.height"
        :singleSelect="args.singleSelect"
        :selected="args.selected"
        :modelValue="args.modelValue"
      />
    \`,
  }),
  args: {
    label: "Location test 2",
    code: "location-test-code-long-format-with-description",
    color: "#9F2424",
    icon: "mdi-cog",
    deviceCount: 1,
    address: "50 rue des Vignes, 75000 Paris",
    width: 418,
    height: 140,
    singleSelect: false,
    modelValue: false,
  },
}`,...(r=(t=o.parameters)==null?void 0:t.docs)==null?void 0:r.source}}};export{o as Default,eo as __namedExportsOrder,oo as default};
