import{F as o}from"./FSMetaValue-S_dJ9Cbf.js";import{P as l}from"./customProperties-DqkON8hk.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./useDateExpression-D5RseApc.js";import"./useDateFormat-DfJ51bRg.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-7hCLWbrT.js";import"./FSIcon-isME0-an.js";import"./useBreakpoints-6tUIJjJR.js";import"./useColors-BNi1wxOe.js";import"./css-A97KoUEy.js";import"./VIcon-D02Iicnb.js";import"./color-DDM4Y9pa.js";import"./size-DhAKDz45.js";import"./FSSpan-Cp8O4g9-.js";import"./useSlots-CjW_5Cz9.js";import"./FSText-D0dKs_t9.js";const h={title:"Core/Components/CustomProperties/MetaValue",component:o,tags:["autodocs"],argTypes:{}},e={args:{customProperty:{id:"1",code:"selector",label:"Selector",categoryLabel:"Category",index:0,entity:1,dataType:l.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3"}},meta:{selector:"1"}},render:n=>({components:{FSMetaValue:o},setup(){return{...n}},template:`
    <FSMetaValue
      v-bind="args"
    />
    `})},w=["Default"];var r,t,a;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
      return { ...args };
    },
    template: \`
    <FSMetaValue
      v-bind="args"
    />
    \`
  })
}`,...(a=(t=e.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};export{e as Default,w as __namedExportsOrder,h as default};
