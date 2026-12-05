import{F as s}from"./FSTile-Oti3WcC9.js";import{F as i}from"./FSLocationTileUI-0EAWzyK2.js";import"./iframe-DRYd8-rE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-schC8JFg.js";import"./FSRow-C30c82we.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./FSCheckbox-6VPDEYJ1.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./FSCol-DyMOPWAa.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./density--IXOrkWl.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./FSEntityCountBadge-D-dKCimC.js";import"./FSColor-TSgFx-IF.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DuGhyIdA.js";import"./FSIconCard-C92Xl6Za.js";import"./FSImage-ah8YN91y.js";import"./FSImageUI-LAbG3T9w.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./VImg-CEcwWO9q.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";const $={title:"Shared/Components/Tiles/Location",component:i,subcomponents:{FSTile:s},tags:["autodocs"],argTypes:{color:{control:"color"},height:{control:"number"},width:{control:"number"}}},o={render:n=>({components:{FSLocationTileUI:i},setup(){return{args:n}},template:`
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
    `}),args:{label:"Location test 2",code:"location-test-code-long-format-with-description",color:"#9F2424",icon:"mdi-cog",deviceCount:1,address:"50 rue des Vignes, 75000 Paris",width:418,height:140,singleSelect:!1,modelValue:!1}},oo=["Default"];var e,t,r;o.parameters={...o.parameters,docs:{...(e=o.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
    label: 'Location test 2',
    code: 'location-test-code-long-format-with-description',
    color: '#9F2424',
    icon: 'mdi-cog',
    deviceCount: 1,
    address: '50 rue des Vignes, 75000 Paris',
    width: 418,
    height: 140,
    singleSelect: false,
    modelValue: false,
  },
}`,...(r=(t=o.parameters)==null?void 0:t.docs)==null?void 0:r.source}}};export{o as Default,oo as __namedExportsOrder,$ as default};
