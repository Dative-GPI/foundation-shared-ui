import{F as s}from"./FSTile-DAOtwa9K.js";import{F as i}from"./FSLocationTileUI-Ub-WMtcd.js";import"./iframe-Bla3ysyI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-DXDTY8wP.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./FSRouterLink-BV1bG_Nk.js";import"./useColors-CvWdWTD-.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./FSCheckbox-DYwLJhHe.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./FSCol-DWOHqMvw.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./density-Bkl6-puU.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./VInput-ykbSfnxz.js";import"./index-C7u_LPZA.js";import"./transition-B_sWmcWN.js";import"./FSEntityCountBadge-Dwk4dtnI.js";import"./FSColor-r2-wxP_h.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BqnaR7ID.js";import"./FSIconCard-BvL4UbG_.js";import"./FSImage-DUcDvd7o.js";import"./FSImageUI-BCo7in9z.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./VImg-DDoV2nby.js";import"./rounded-BXn8TchD.js";import"./index-Dm-oDpf6.js";import"./useImages-k-4Ft0Xr.js";import"./composableFactory-B0JEktX8.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tcXUSrcK.js";const oo={title:"Shared/Components/Tiles/Location",component:i,subcomponents:{FSTile:s},tags:["autodocs"],argTypes:{color:{control:"color"},height:{control:"number"},width:{control:"number"}}},o={render:n=>({components:{FSLocationTileUI:i},setup(){return{args:n}},template:`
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
