import{ad as O,c as x,ae as w,af as s,ag as A,aw as p,al as g,am as u,ah as d,ar as I,as as E,at as G,ak as h}from"./iframe-DGrE3sco.js";import{F as q}from"./FSGrid-BxdZtdtf.js";import{F as L,a as n}from"./FSMetaValue-zbe9yH34.js";import{F as D}from"./FSIcon-CR-ALsl0.js";import{P as i,a as B}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSText-DPNvdYH1.js";import"./useColors-aktergZq.js";import"./useBreakpoints-ShZ6aliv.js";import"./useSlots-C5a0tuM-.js";import"./FSCol-B4lut_Yk.js";import"./css-Bz4_iJT-.js";import"./FSRow-Ccnaq1UN.js";import"./useDateExpression-C5-KQK9t.js";import"./useDateFormat-CYd3a6J5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-BzL-Z_fN.js";import"./FSSpan-C9ZQ8dZv.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";const z=O({name:"FSMetaGrid",components:{FSMetaValue:L,FSGrid:q},props:{items:{type:Array,default:()=>[],required:!1},customProperties:{type:Array,default:()=>[],required:!1},meta:{type:Object,required:!0}},setup(e){const y=x(()=>e.items.filter(l=>l.code.startsWith("meta.")).map(l=>({value:l,customProperty:c(l.code)}))),c=l=>e.customProperties.find(f=>`meta.${f.code}`===l);return{metaItems:y}}});function $(e,y,c,l,f,k){const F=g("FSMetaValue"),C=g("FSGrid");return u(),s(C,{items:e.$props.items},A({_:2},[p(e.$slots,(r,t)=>({name:t,fn:d(M=>[I(e.$slots,t,E(G(M)))])})),p(e.metaItems,(r,t)=>({name:`item.${r.value.code}`,fn:d(()=>[!r.value.hideDefault&&r.customProperty?(u(),s(F,{key:0,customProperty:r.customProperty,meta:e.meta},null,8,["customProperty","meta"])):h("",!0)])})),p(e.metaItems,(r,t)=>({name:`item-end.${r.value.code}`,fn:d(()=>[r.value.hideDefault&&r.customProperty?(u(),s(F,{key:0,customProperty:r.customProperty,meta:e.meta},null,8,["customProperty","meta"])):h("",!0)])}))]),1032,["items"])}const m=w(z,[["render",$]]),ue={title:"Core/Components/CustomProperties/MetaGrid",component:m,tags:["autodocs"],argTypes:{}},a={args:{items:[{label:"Permission 1",code:"permission1",value:"1",hideDefault:!1},{label:"Permission 2",code:"permission2",value:"2",hideDefault:!1},{label:"Permission 3",code:"permission3",value:"3",hideDefault:!1},{label:"Permission 4",code:"permission4",value:"4",hideDefault:!1},{label:"Permission 5",code:"permission5",value:"5",hideDefault:!0},{label:"CustomString",code:"meta.property1",value:"",hideDefault:!1},{label:"CustomIcon",code:"meta.property2",value:"",hideDefault:!0},{label:"Dernière maintenance",code:"meta.lastMaintenance",value:"",hideDefault:!0}],customProperties:[{id:"3",code:"property1",label:"CustomString",categoryLabel:"Category",index:0,entity:1,dataType:i.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:n.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:n.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},{id:"2",code:"property2",label:"CustomIcon",categoryLabel:"Category",index:0,entity:1,dataType:i.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:n.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:n.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},{id:"1",allowedValues:{},categoryLabel:"Entretien",code:"lastMaintenance",defaultValue:"",colorMap:[{priority:2,filterType:n.More,filterValues:["now + 1M"],color:"#00FF00"},{priority:1,filterType:n.More,filterValues:["now + 4M"],color:"#00B0FF"},{priority:0,filterType:n.LessOrEqual,filterValues:["now + 4M"],color:"#FF0000"}],colorful:!0,dataType:3,entity:B.Device,history:!1,historySize:10,index:5,label:"Dernière maintenance",readOnlyAdmin:!1,readOnlyCore:!0,useOnlyAllowedValues:!1}],meta:{property1:"meta1",property2:"mdi-ab-testing",lastMaintenance:"1704346065004"}},render:e=>({components:{FSMetaGrid:m,FSIcon:D},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSMetaGrid
          v-bind="args"
        />
      </div>
    </div>`})},o={args:{items:[{label:"Permission 1",code:"permission1",value:"1",hideDefault:!1},{label:"Permission 2",code:"permission2",value:"2",hideDefault:!1},{label:"Permission 3",code:"permission3",value:"3",hideDefault:!1},{label:"Permission 4",code:"permission4",value:"4",hideDefault:!1},{label:"Permission 5",code:"permission5",value:"5",hideDefault:!0},{label:"CustomString",code:"meta.property1",value:"",hideDefault:!1},{label:"CustomIcon",code:"meta.property2",value:"",hideDefault:!0}],customProperties:[{id:"3",code:"property1",label:"CustomString",categoryLabel:"Category",index:0,entity:1,dataType:i.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:n.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:n.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},{id:"2",code:"property2",label:"CustomIcon",categoryLabel:"Category",index:0,entity:1,dataType:i.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:n.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:n.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}}],meta:{property1:"meta1",property2:"mdi-ab-testing"}},render:e=>({components:{FSMetaGrid:m,FSIcon:D},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSMetaGrid
          v-bind="args"
        >
          <template #header="{ item }">
            {{ item.label }}
          </template>
          <template #item-end="{ item }">
            {{ item.value }}
          </template>
          <template #header.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
          <template #item-end.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
        </FSMetaGrid>
      </div>
    </div>`})},de=["Default","Variations"];var b,v,V;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Permission 1",
      code: "permission1",
      value: "1",
      hideDefault: false
    }, {
      label: "Permission 2",
      code: "permission2",
      value: "2",
      hideDefault: false
    }, {
      label: "Permission 3",
      code: "permission3",
      value: "3",
      hideDefault: false
    }, {
      label: "Permission 4",
      code: "permission4",
      value: "4",
      hideDefault: false
    }, {
      label: "Permission 5",
      code: "permission5",
      value: "5",
      hideDefault: true
    }, {
      label: "CustomString",
      code: "meta.property1",
      value: "",
      hideDefault: false
    }, {
      label: "CustomIcon",
      code: "meta.property2",
      value: "",
      hideDefault: true
    }, {
      label: "Dernière maintenance",
      code: "meta.lastMaintenance",
      value: "",
      hideDefault: true
    }
  ],
    customProperties: [{
      id: "3",
      code: "property1",
      label: "CustomString",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: true,
      colorMap: [{
        priority: 2,
        filterType: FilterType.Equal,
        filterValues: ["Bingo"],
        color: "#00FF00"
      }, {
        priority: 1,
        filterType: FilterType.None,
        filterValues: [],
        color: "#FF0000"
      }],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "2",
      code: "property2",
      label: "CustomIcon",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Icon,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: true,
      colorMap: [{
        priority: 2,
        filterType: FilterType.Equal,
        filterValues: ["Bingo"],
        color: "#00FF00"
      }, {
        priority: 1,
        filterType: FilterType.None,
        filterValues: [],
        color: "#FF0000"
      }],
      useOnlyAllowedValues: false,
      allowedValues: {}
    },
    {
      id: "1",
      allowedValues: {},
      categoryLabel: "Entretien",
      code: "lastMaintenance",
      defaultValue: "",
      colorMap: [
        {
            "priority": 2,
            "filterType": FilterType.More,
            "filterValues": [
              "now + 1M"
            ],
            "color": "#00FF00"
        },
        {
            "priority": 1,
            "filterType": FilterType.More,
            "filterValues": [
              "now + 4M"
            ],
            "color": "#00B0FF"
        },
        {
          "priority": 0,
          "filterType": FilterType.LessOrEqual,
          "filterValues": [
            "now + 4M"
          ],
          "color": "#FF0000"
      }
      ],
      colorful: true,
      dataType: 3,
      entity: PropertyEntity.Device,
      history: false,
      historySize: 10,
      index: 5,
      label: "Dernière maintenance",
      readOnlyAdmin: false,
      readOnlyCore: true,
      useOnlyAllowedValues: false
    }],
    meta: {
      property1: "meta1",
      property2: "mdi-ab-testing",
      lastMaintenance: "1704346065004"
    }
  },
  render: (args) => ({
    components: { FSMetaGrid, FSIcon },
    setup() {
      return { args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSMetaGrid
          v-bind="args"
        />
      </div>
    </div>\`
  })
}`,...(V=(v=a.parameters)==null?void 0:v.docs)==null?void 0:V.source}}};var S,T,P;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    items: [{
      label: "Permission 1",
      code: "permission1",
      value: "1",
      hideDefault: false
    }, {
      label: "Permission 2",
      code: "permission2",
      value: "2",
      hideDefault: false
    }, {
      label: "Permission 3",
      code: "permission3",
      value: "3",
      hideDefault: false
    }, {
      label: "Permission 4",
      code: "permission4",
      value: "4",
      hideDefault: false
    }, {
      label: "Permission 5",
      code: "permission5",
      value: "5",
      hideDefault: true
    }, {
      label: "CustomString",
      code: "meta.property1",
      value: "",
      hideDefault: false
    }, {
      label: "CustomIcon",
      code: "meta.property2",
      value: "",
      hideDefault: true
    }],
    customProperties: [{
      id: "3",
      code: "property1",
      label: "CustomString",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.String,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: true,
      colorMap: [{
        priority: 2,
        filterType: FilterType.Equal,
        filterValues: ["Bingo"],
        color: "#00FF00"
      }, {
        priority: 1,
        filterType: FilterType.None,
        filterValues: [],
        color: "#FF0000"
      }],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }, {
      id: "2",
      code: "property2",
      label: "CustomIcon",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Icon,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: true,
      colorMap: [{
        priority: 2,
        filterType: FilterType.Equal,
        filterValues: ["Bingo"],
        color: "#00FF00"
      }, {
        priority: 1,
        filterType: FilterType.None,
        filterValues: [],
        color: "#FF0000"
      }],
      useOnlyAllowedValues: false,
      allowedValues: {}
    }],
    meta: {
      property1: "meta1",
      property2: "mdi-ab-testing"
    }

  },
  render: (args) => ({
    components: { FSMetaGrid, FSIcon },
    setup() {
      return { args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSMetaGrid
          v-bind="args"
        >
          <template #header="{ item }">
            {{ item.label }}
          </template>
          <template #item-end="{ item }">
            {{ item.value }}
          </template>
          <template #header.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
          <template #item-end.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
        </FSMetaGrid>
      </div>
    </div>\`
  })
}`,...(P=(T=o.parameters)==null?void 0:T.docs)==null?void 0:P.source}}};export{a as Default,o as Variations,de as __namedExportsOrder,ue as default};
