var _=Object.defineProperty;var P=(e,t,o)=>t in e?_(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var l=(e,t,o)=>P(e,typeof t!="symbol"?t+"":t,o);import{a$ as h,ag as O,r as E,R as $,_ as w,ah as v,am as y,b as a,ak as n,F as d,ao as m,aw as I,ai as R,ap as q,aq as H}from"./iframe-DbScePhi.js";import{_ as C}from"./FSButton-NYV3j1zR.js";import{F as S}from"./FSDialog-CUnJcWj_.js";import{_ as V,F as c}from"./FSMetaValue-BoRhYcYU.js";import{u as L}from"./useDateFormat-Dndz8Bor.js";import{C as U}from"./composableFactory-P9GjfhWc.js";import{C as D}from"./base-Bhl0EBuN.js";import{i as N}from"./datesTools-DpylUQoJ.js";import{F as f}from"./FSCol-CKZq2EvR.js";import{_ as k}from"./FSRow-KxCttluq.js";import{_ as A}from"./FSText-DzRySWY-.js";import{E as B}from"./applications-WAjZkOx7.js";import{P as x}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-TpoWe-yy.js";import"./FSSpan-BessVZtE.js";import"./useBreakpoints-CRuIxWVI.js";import"./useSlots-B0rU1NU8.js";import"./FSIcon-wxqPtTHy.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./FSCard-BBWKVJLI.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";import"./attrs-MHE5gvkP.js";import"./VDialog-BGeWwdJM.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./useDateExpression-BPL9292H.js";import"./FSIconCheck-CPFFnXD_.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=(e,t,o)=>`${D()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class j{constructor(t){l(this,"value");l(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?N(t.timestamp):null}}const Y={...h.addCustom("getMany",(e,t,o,i)=>e.get(z(t,o,i)),e=>e.map(t=>new j(t)))},G=U.custom(Y.getMany),J=O({name:"FSMetaHistory",components:{FSMetaValue:V,FSButton:C,FSDialog:S},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=L(),{fetch:o,entity:i}=G(),p=E(!1);return $(()=>e.entityId,async(u,r)=>{w.isEqual(u,r)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{props:e,customPropertyValues:i,dialog:p,epochToLongTimeFormat:t}}});function K(e,t,o,i,p,u){return m(),y(d,null,[a(C,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=r=>e.dialog=!e.dialog)},null,8,["label"]),a(S,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=r=>e.dialog=r)},{body:n(()=>[a(f,null,{default:n(()=>[(m(!0),y(d,null,I(e.customPropertyValues,(r,M)=>(m(),R(k,{key:M},{default:n(()=>[a(A,null,{default:n(()=>[q(H(e.epochToLongTimeFormat(r.timestamp)),1)]),_:2},1024),a(f,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[a(V,{meta:{code:r.value},customProperty:e.props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const b=v(J,[["render",K]]),ke={title:"Core/Components/CustomProperties/MetaHistory",component:b,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:x.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:c.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:c.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:B.Model},render:e=>({components:{FSMetaHistory:b},setup(){return{args:e}},template:`
      <FSMetaHistory
        v-bind="args"
      />
    `})},Ae=["Default"];var F,g,T;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(T=(g=s.parameters)==null?void 0:g.docs)==null?void 0:T.source}}};export{s as Default,Ae as __namedExportsOrder,ke as default};
