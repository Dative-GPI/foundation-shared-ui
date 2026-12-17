import{F as s}from"./FSTile-BbRakAhB.js";import{F as i}from"./FSLocationTileUI-Bw7Kyuck.js";import"./iframe-B4pK-IKK.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSCheckbox-CmqEcEG-.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSCol-BoTXoxNu.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./density-BAC7rnVs.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./VInput-ACMQU6yY.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./FSEntityCountBadge-U9DnDLZQ.js";import"./FSColor-CZzDo4nn.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CxD_ex43.js";import"./FSIconCard-DN7J_ZV-.js";import"./FSImage-Cc9Zp9GQ.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./useImages-hdLVlWpQ.js";import"./composableFactory-D4rEFOey.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSTltWay.js";const oo={title:"Shared/Components/Tiles/Location",component:i,subcomponents:{FSTile:s},tags:["autodocs"],argTypes:{color:{control:"color"},height:{control:"number"},width:{control:"number"}}},o={render:n=>({components:{FSLocationTileUI:i},setup(){return{args:n}},template:`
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
