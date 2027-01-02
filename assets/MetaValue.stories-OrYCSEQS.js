import{_ as o}from"./FSMetaValue-BhtBjGhH.js";import{P as l}from"./customProperties-DqkON8hk.js";import"./iframe-BNPwdpDM.js";import"./preload-helper-Dp1pzeXC.js";import"./useDateExpression-D6yEHH6o.js";import"./useDateFormat-BXyvkYEW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-kHktF_wZ.js";import"./FSIcon-jVq2Stqv.js";import"./useBreakpoints-eb6EQl02.js";import"./useColors-E_Q6oA-h.js";import"./css-Cp3D1Kes.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./FSSpan-BkweY3rZ.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSText-DeWK1YgR.js";const h={title:"Core/Components/CustomProperties/MetaValue",component:o,tags:["autodocs"],argTypes:{}},e={args:{customProperty:{id:"1",code:"selector",label:"Selector",categoryLabel:"Category",index:0,entity:1,dataType:l.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3"}},meta:{selector:"1"}},render:n=>({components:{FSMetaValue:o},setup(){return{args:n}},template:`
    <FSMetaValue
      v-bind="args"
    />
    `})},w=["Default"];var t,r,a;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    customProperty: {
      id: "1",
      code: "selector",
      label: "Selector",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: false,
      colorMap: [],
      useOnlyAllowedValues: true,
      allowedValues: { ["1"]: "value1", ["2"]: "value 2", ["3"]: "value 3"}
    },
    meta: {
      selector: "1"
    }
  },
  render: (args) => ({
    components: { FSMetaValue },
    setup() {
      return { args };
    },
    template: \`
    <FSMetaValue
      v-bind="args"
    />
    \`
  })
}`,...(a=(r=e.parameters)==null?void 0:r.docs)==null?void 0:a.source}}};export{e as Default,w as __namedExportsOrder,h as default};
