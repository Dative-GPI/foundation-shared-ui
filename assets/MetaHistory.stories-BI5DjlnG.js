var O=Object.defineProperty;var E=(e,t,o)=>t in e?O(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var m=(e,t,o)=>E(e,typeof t!="symbol"?t+"":t,o);import{a$ as _,af as $,r as v,Q as w,_ as I,ag as q,al as c,b as r,aj as n,F as f,an as p,ao as u,ay as D,ah as R,ap as H,aq as L}from"./iframe-BA4YvDXV.js";import{F as V}from"./FSButton-Dr79wryi.js";import{F as U}from"./FSDialog-BH6Zg2Hn.js";import{F as N,a as F}from"./FSMetaValue-BOBlSgKl.js";import{u as k}from"./useDateFormat-CijxMPA1.js";import{C as A}from"./composableFactory-cLXb6STv.js";import{C as B}from"./base-3kTyIQyU.js";import{i as x}from"./datesTools-DpylUQoJ.js";import{F as g}from"./FSCol-BkhUY45U.js";import{F as j}from"./FSRow-CXpG3h5N.js";import{E as z}from"./applications-WAjZkOx7.js";import{P as Q}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./useColors-Qw2_e5NM.js";import"./useBreakpoints-uE1swXB9.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./css-Dv8y04Ht.js";import"./VIcon-DI4mIUoj.js";import"./color-CtvvVvxy.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./VDialog-HXq2c-k3.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./useDateExpression-BwEez_wE.js";import"./FSIconCheck-DIslaWSz.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Y=(e,t,o)=>`${B()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class G{constructor(t){m(this,"value");m(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?x(t.timestamp):null}}const J={..._.addCustom("getMany",(e,t,o,i)=>e.get(Y(t,o,i)),e=>e.map(t=>new G(t)))},K=A.custom(J.getMany),W=$({name:"FSMetaHistory",components:{FSMetaValue:N,FSButton:V,FSDialog:U},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=k(),{fetch:o,entity:i}=K(),y=v(!1);return w(()=>e.entityId,async(d,l)=>{I.isEqual(d,l)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{props:e,customPropertyValues:i,dialog:y,epochToLongTimeFormat:t}}});function X(e,t,o,i,y,d){const l=p("FSText"),b=p("FSMetaValue"),P=p("FSDialog");return u(),c(f,null,[r(V,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=a=>e.dialog=!e.dialog)},null,8,["label"]),r(P,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=a=>e.dialog=a)},{body:n(()=>[r(g,null,{default:n(()=>[(u(!0),c(f,null,D(e.customPropertyValues,(a,h)=>(u(),R(j,{key:h},{default:n(()=>[r(l,null,{default:n(()=>[H(L(e.epochToLongTimeFormat(a.timestamp)),1)]),_:2},1024),r(g,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[r(b,{meta:{code:a.value},customProperty:e.props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const M=q(W,[["render",X]]),Be={title:"Core/Components/CustomProperties/MetaHistory",component:M,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:Q.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:F.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:F.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:z.Model},render:e=>({components:{FSMetaHistory:M},setup(){return{args:e}},template:`
      <FSMetaHistory
        v-bind="args"
      />
    `})},xe=["Default"];var T,S,C;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    customProperty: {
      id: "1",
      code: "code",
      label: "Number",
      categoryLabel: "Category",
      index: 0,
      entity: 1,
      dataType: PropertyDataType.Number,
      readOnlyCore: false,
      readOnlyAdmin: false,
      defaultValue: "",
      history: false,
      historySize: 0,
      colorful: true,
      colorMap: [{
        priority: 1,
        filterType: FilterType.MoreOrEqual,
        filterValues: ["5"],
        color: "#0000FF"
      }, {
        priority: 2,
        filterType: FilterType.MoreOrEqual,
        filterValues: ["50"],
        color: "#FF0000"
      }],
      useOnlyAllowedValues: false,
      allowedValues: {}
    },
    entityId: "1",
    entityType: EntityType.Model
  },
  render: (args) => ({
    components: { FSMetaHistory },
    setup() {
      return { args };
    },
    template: \`
      <FSMetaHistory
        v-bind="args"
      />
    \`
  })
}`,...(C=(S=s.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};export{s as Default,xe as __namedExportsOrder,Be as default};
