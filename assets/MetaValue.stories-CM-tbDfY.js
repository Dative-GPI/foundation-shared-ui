import{F as o}from"./FSMetaValue-ezmeARWu.js";import{P as l}from"./customProperties-DqkON8hk.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./useDateExpression-B3stNjW9.js";import"./useDateFormat-BvjdjJ-Q.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-PtvyRx48.js";import"./FSIcon-BvPbSLLd.js";import"./useBreakpoints-CjVfPaIT.js";import"./useColors-DMslDC7c.js";import"./css-BndYlxap.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSText-BTB6CV5U.js";const h={title:"Core/Components/CustomProperties/MetaValue",component:o,tags:["autodocs"],argTypes:{}},e={args:{customProperty:{id:"1",code:"selector",label:"Selector",categoryLabel:"Category",index:0,entity:1,dataType:l.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!1,colorMap:[],useOnlyAllowedValues:!0,allowedValues:{1:"value1",2:"value 2",3:"value 3"}},meta:{selector:"1"}},render:n=>({components:{FSMetaValue:o},setup(){return{...n}},template:`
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
