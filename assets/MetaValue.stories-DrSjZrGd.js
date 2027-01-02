import{_ as o}from"./FSMetaValue-AYZsvxZg.js";import{P as l}from"./customProperties-DqkON8hk.js";import"./iframe-DMYeYGUI.js";import"./preload-helper-Dp1pzeXC.js";import"./useDateExpression-DU9osEeX.js";import"./useDateFormat-Co9FU49c.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-CR3_ajpz.js";import"./FSIcon-BOJAtHr8.js";import"./useBreakpoints-BF_J-0dC.js";import"./useColors-DPZe6YlA.js";import"./css-BLbJ5VdS.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./FSSpan-x0yq0j6-.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSText-DtkbyUf5.js";const h={title:"Core/Components/CustomProperties/MetaValue",component:o,tags:["autodocs"],argTypes:{}},e={args:{customProperty:{id:"1",code:"selector",label:"Selector",categoryLabel:"Category",index:0,entity:1,dataType:l.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3"}},meta:{selector:"1"}},render:n=>({components:{FSMetaValue:o},setup(){return{args:n}},template:`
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
