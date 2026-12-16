import{_ as o}from"./FSMetaValue-DIMPj1Za.js";import{P as l}from"./customProperties-DqkON8hk.js";import"./iframe-N_eZX91G.js";import"./preload-helper-Dp1pzeXC.js";import"./useDateExpression-BjfajpiP.js";import"./useDateFormat-BS7zDSFQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-BCW6u7IO.js";import"./FSIcon-CWXYB0Ys.js";import"./useBreakpoints-YVsobryZ.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSSpan-CxZdmX1U.js";import"./useSlots-BQMmUBEX.js";import"./FSText-BdWKA7sD.js";const _={title:"Core/Components/CustomProperties/MetaValue",component:o,tags:["autodocs"],argTypes:{}},e={args:{customProperty:{id:"1",code:"selector",label:"Selector",categoryLabel:"Category",index:0,entity:1,dataType:l.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3"}},meta:{selector:"1"}},render:n=>({components:{FSMetaValue:o},setup(){return{args:n}},template:`
    <FSMetaValue
      v-bind="args"
    />
    `})},h=["Default"];var t,r,a;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
}`,...(a=(r=e.parameters)==null?void 0:r.docs)==null?void 0:a.source}}};export{e as Default,h as __namedExportsOrder,_ as default};
