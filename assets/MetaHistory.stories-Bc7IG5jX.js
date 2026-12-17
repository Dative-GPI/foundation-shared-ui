var _=Object.defineProperty;var P=(e,t,o)=>t in e?_(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var l=(e,t,o)=>P(e,typeof t!="symbol"?t+"":t,o);import{ab as O,ag as h,r as E,K as $,_ as v,al as w,aq as y,b as a,ao as n,F as d,as as m,aA as I,am as q,at as R,au as H}from"./iframe-CHdT1Dsh.js";import{_ as C}from"./FSButton-DE2717xg.js";import{F as S}from"./FSDialog-DeIfO3QE.js";import{_ as V,F as c}from"./FSMetaValue-BEawf10c.js";import{u as L}from"./useDateFormat-CVEh4H_O.js";import{C as U}from"./composableFactory-CYU2rHlA.js";import{C as D}from"./base-MBHtFBH9.js";import{i as N}from"./datesTools-DpylUQoJ.js";import{F as f}from"./FSCol-TykoByYv.js";import{_ as A}from"./FSRow-C4Mzg3R8.js";import{_ as k}from"./FSText-jkujOz3O.js";import{E as B}from"./applications-WAjZkOx7.js";import{P as x}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSIcon-CVpC2YIh.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./useDateExpression-C1OSHK2K.js";import"./FSIconCheck-BMNgPmdt.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=(e,t,o)=>`${D()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class j{constructor(t){l(this,"value");l(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?N(t.timestamp):null}}const K={...O.addCustom("getMany",(e,t,o,i)=>e.get(z(t,o,i)),e=>e.map(t=>new j(t)))},Y=U.custom(K.getMany),G=h({name:"FSMetaHistory",components:{FSMetaValue:V,FSButton:C,FSDialog:S},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=L(),{fetch:o,entity:i}=Y(),p=E(!1);return $(()=>e.entityId,async(u,r)=>{v.isEqual(u,r)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{props:e,customPropertyValues:i,dialog:p,epochToLongTimeFormat:t}}});function J(e,t,o,i,p,u){return m(),y(d,null,[a(C,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=r=>e.dialog=!e.dialog)},null,8,["label"]),a(S,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=r=>e.dialog=r)},{body:n(()=>[a(f,null,{default:n(()=>[(m(!0),y(d,null,I(e.customPropertyValues,(r,M)=>(m(),q(A,{key:M},{default:n(()=>[a(k,null,{default:n(()=>[R(H(e.epochToLongTimeFormat(r.timestamp)),1)]),_:2},1024),a(f,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[a(V,{meta:{code:r.value},customProperty:e.props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const b=w(G,[["render",J]]),ke={title:"Core/Components/CustomProperties/MetaHistory",component:b,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:x.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:c.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:c.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:B.Model},render:e=>({components:{FSMetaHistory:b},setup(){return{args:e}},template:`
      <FSMetaHistory
        v-bind="args"
      />
    `})},Be=["Default"];var F,g,T;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(T=(g=s.parameters)==null?void 0:g.docs)==null?void 0:T.source}}};export{s as Default,Be as __namedExportsOrder,ke as default};
