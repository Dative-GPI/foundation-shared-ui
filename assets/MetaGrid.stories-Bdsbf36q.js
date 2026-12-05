import{aa as w,c as E,af as x,ag as d,ah as G,au as F,am as m,ai as t,ar as q,as as L,at as B,al as g,b as i,an as s,ao as v,A as z}from"./iframe-D66aMssq.js";import{F as A}from"./FSGrid-NrbXcEXj.js";import{_ as b,F as r}from"./FSMetaValue-BpJTNa5J.js";import{_ as h}from"./FSIcon-BOKikhNu.js";import{P as c,a as I}from"./customProperties-DqkON8hk.js";import{C as N}from"./customPropertyInfos-wUt-hv2k.js";import{_ as V}from"./FSText-DuJMK2v2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-ZQsvlvlu.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./FSRow-lMkV5MGu.js";import"./useColors-CBh8UXXb.js";import"./useSlots-DYTPHP8z.js";import"./useDateExpression-CKId7C81.js";import"./useDateFormat-BxK8G8Bb.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";import"./FSIconCheck-BWQTLA8F.js";import"./FSSpan-5ne5ewzW.js";import"./VIcon-cu7EpKkS.js";import"./color-BGBH_ofn.js";import"./size-CHb9InAl.js";const k=w({name:"FSMetaGrid",components:{FSMetaValue:b,FSGrid:A},props:{items:{type:Array,default:()=>[],required:!1},customProperties:{type:Array,default:()=>[],required:!1},meta:{type:Object,required:!0}},setup(e){const o=E(()=>e.items.filter(a=>a.code.startsWith("meta.")).map(a=>({value:a,customProperty:y(a.code)}))),y=a=>e.customProperties.find(f=>`meta.${f.code}`===a);return{props:e,metaItems:o}}});function j(e,o,y,a,f,_){return m(),d(A,{items:e.props.items},G({_:2},[F(e.$slots,(n,l)=>({name:l,fn:t($=>[q(e.$slots,l,L(B($)))])})),F(e.metaItems,(n,l)=>({name:`item.${n.value.code}`,fn:t(()=>[!n.value.hideDefault&&n.customProperty?(m(),d(b,{key:0,customProperty:n.customProperty,meta:e.props.meta},null,8,["customProperty","meta"])):g("",!0)])})),F(e.metaItems,(n,l)=>({name:`item-end.${n.value.code}`,fn:t(()=>[n.value.hideDefault&&n.customProperty?(m(),d(b,{key:0,customProperty:n.customProperty,meta:e.props.meta},null,8,["customProperty","meta"])):g("",!0)])}))]),1032,["items"])}const P=x(k,[["render",j]]),R=[{label:"Permission 1",code:"permission1",value:"1",hideDefault:!1},{label:"Permission 2",code:"permission2",value:"2",hideDefault:!1},{label:"Permission 3",code:"permission3",value:"3",hideDefault:!1},{label:"Permission 4",code:"permission4",value:"4",hideDefault:!1},{label:"Permission 5",code:"permission5",value:"5",hideDefault:!0},{label:"CustomString",code:"meta.property1",value:"",hideDefault:!1},{label:"CustomIcon",code:"meta.property2",value:"",hideDefault:!0}],W=[{priority:2,filterType:r.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:r.None,filterValues:[],color:"#FF0000"}],H=[{id:"3",code:"property1",label:"CustomString",dataType:c.String},{id:"2",code:"property2",label:"CustomIcon",dataType:c.Icon}].map(e=>new N({...e,categoryLabel:"Category",index:0,entity:I.DeviceOrganisation,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:W,useOnlyAllowedValues:!1,allowedValues:{}})),J={property1:"meta1",property2:"mdi-ab-testing"},K=w({name:"MetaGridVariations",setup(){return{customProperties:H,items:R,meta:J}}});function Q(e,o,y,a,f,_){return m(),d(P,{items:e.items,customProperties:e.customProperties,meta:e.meta},{header:t(({item:n})=>[i(V,null,{default:t(()=>[s(v(n.label),1)]),_:2},1024)]),"item-end":t(({item:n})=>[i(V,null,{default:t(()=>[s(v(n.value),1)]),_:2},1024)]),"header.permission1":t(()=>[i(h,null,{default:t(()=>[...o[0]||(o[0]=[s(" mdi-check-circle ",-1)])]),_:1})]),"item-end.permission1":t(()=>[i(h,null,{default:t(()=>[...o[1]||(o[1]=[s(" mdi-check-circle ",-1)])]),_:1})]),_:1},8,["items","customProperties","meta"])}const U=x(K,[["render",Q]]),X=`<template>
  <FSMetaGrid
    :items="items"
    :customProperties="customProperties"
    :meta="meta"
  >
    <template
      #header="{ item }"
    >
      <FSText>
        {{ item.label }}
      </FSText>
    </template>
    <template
      #item-end="{ item }"
    >
      <FSText>
        {{ item.value }}
      </FSText>
    </template>
    <template
      #header.permission1
    >
      <FSIcon>
        mdi-check-circle
      </FSIcon>
    </template>
    <template
      #item-end.permission1
    >
      <FSIcon>
        mdi-check-circle
      </FSIcon>
    </template>
  </FSMetaGrid>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import { FilterType, PropertyDataType, PropertyEntity } from "@dative-gpi/foundation-shared-domain/enums";
import { CustomPropertyInfos } from "@dative-gpi/foundation-core-domain/models";

const items = [
  { label: "Permission 1", code: "permission1", value: "1", hideDefault: false },
  { label: "Permission 2", code: "permission2", value: "2", hideDefault: false },
  { label: "Permission 3", code: "permission3", value: "3", hideDefault: false },
  { label: "Permission 4", code: "permission4", value: "4", hideDefault: false },
  { label: "Permission 5", code: "permission5", value: "5", hideDefault: true },
  { label: "CustomString", code: "meta.property1", value: "", hideDefault: false },
  { label: "CustomIcon", code: "meta.property2", value: "", hideDefault: true }
];

const colorMap = [{
  priority: 2,
  filterType: FilterType.Equal,
  filterValues: ["Bingo"],
  color: "#00FF00"
}, {
  priority: 1,
  filterType: FilterType.None,
  filterValues: [],
  color: "#FF0000"
}];

const customProperties = [{
  id: "3",
  code: "property1",
  label: "CustomString",
  dataType: PropertyDataType.String
}, {
  id: "2",
  code: "property2",
  label: "CustomIcon",
  dataType: PropertyDataType.Icon
}].map((property) => new CustomPropertyInfos({
  ...property,
  categoryLabel: "Category",
  index: 0,
  entity: PropertyEntity.DeviceOrganisation,
  readOnlyCore: false,
  readOnlyAdmin: false,
  defaultValue: "",
  history: false,
  historySize: 0,
  colorful: true,
  colorMap,
  useOnlyAllowedValues: false,
  allowedValues: {}
}));

const meta = {
  property1: "meta1",
  property2: "mdi-ab-testing"
};

export default defineComponent({
  name: "MetaGridVariations",
  setup() {
    return {
      customProperties,
      items,
      meta
    };
  }
});
<\/script>
`,Ve={title:"Core/Components/CustomProperties/MetaGrid",component:P,tags:["autodocs"],argTypes:{}},p={args:{items:[{label:"Permission 1",code:"permission1",value:"1",hideDefault:!1},{label:"Permission 2",code:"permission2",value:"2",hideDefault:!1},{label:"Permission 3",code:"permission3",value:"3",hideDefault:!1},{label:"Permission 4",code:"permission4",value:"4",hideDefault:!1},{label:"Permission 5",code:"permission5",value:"5",hideDefault:!0},{label:"CustomString",code:"meta.property1",value:"",hideDefault:!1},{label:"CustomIcon",code:"meta.property2",value:"",hideDefault:!0},{label:"Dernière maintenance",code:"meta.lastMaintenance",value:"",hideDefault:!0}],customProperties:[{id:"3",code:"property1",label:"CustomString",categoryLabel:"Category",index:0,entity:1,dataType:c.String,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:r.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:r.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},{id:"2",code:"property2",label:"CustomIcon",categoryLabel:"Category",index:0,entity:1,dataType:c.Icon,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:2,filterType:r.Equal,filterValues:["Bingo"],color:"#00FF00"},{priority:1,filterType:r.None,filterValues:[],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},{id:"1",allowedValues:{},categoryLabel:"Entretien",code:"lastMaintenance",defaultValue:"",colorMap:[{priority:2,filterType:r.More,filterValues:["now + 1M"],color:"#00FF00"},{priority:1,filterType:r.More,filterValues:["now + 4M"],color:"#00B0FF"},{priority:0,filterType:r.LessOrEqual,filterValues:["now + 4M"],color:"#FF0000"}],colorful:!0,dataType:3,entity:I.Device,history:!1,historySize:10,index:5,label:"Dernière maintenance",readOnlyAdmin:!1,readOnlyCore:!0,useOnlyAllowedValues:!1}],meta:{property1:"meta1",property2:"mdi-ab-testing",lastMaintenance:"1704346065004"}},render:e=>({components:{FSMetaGrid:P,FSIcon:h},setup(){return{args:e}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSMetaGrid
          v-bind="args"
        />
      </div>
    </div>`})},u={render:()=>z(U),parameters:{controls:{disable:!0},docs:{source:{code:X}}}},Te=["Default","Variations"];var T,D,S;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
}`,...(S=(D=p.parameters)==null?void 0:D.docs)==null?void 0:S.source}}};var C,M,O;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => h(MetaGridVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: MetaGridVariationsSource } } }
}`,...(O=(M=u.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};export{p as Default,u as Variations,Te as __namedExportsOrder,Ve as default};
