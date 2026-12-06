var _=Object.defineProperty;var P=(e,t,o)=>t in e?_(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var l=(e,t,o)=>P(e,typeof t!="symbol"?t+"":t,o);import{a$ as h,ag as O,r as E,R as $,_ as w,ah as v,am as y,b as a,ak as n,F as d,ao as m,aw as I,ai as R,ap as q,aq as H}from"./iframe-Duwswhw1.js";import{_ as C}from"./FSButton-D0nSQksc.js";import{F as S}from"./FSDialog-BXFsGoRS.js";import{_ as V,F as c}from"./FSMetaValue-DHtzGToD.js";import{u as L}from"./useDateFormat-BZsOaggl.js";import{C as U}from"./composableFactory-BqeNWlJv.js";import{C as D}from"./base-DedxH9DQ.js";import{i as N}from"./datesTools-DpylUQoJ.js";import{F as f}from"./FSCol-BiSBu27b.js";import{_ as k}from"./FSRow-CyEp6LcL.js";import{_ as A}from"./FSText-DXWjq02O.js";import{E as B}from"./applications-WAjZkOx7.js";import{P as x}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BGcZDD54.js";import"./FSSpan-CqXvgxxs.js";import"./useBreakpoints-BpDNi2Pm.js";import"./useSlots-vaak-Ik_.js";import"./FSIcon-BQceSjse.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./VDialog-YRIODhHo.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./anchor-rHcz60c2.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./transition-v4NxO7R3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./VDefaultsProvider-B4tgowIR.js";import"./useDateExpression-D_J0xEyd.js";import"./FSIconCheck-CkTZc0Xu.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const z=(e,t,o)=>`${D()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class j{constructor(t){l(this,"value");l(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?N(t.timestamp):null}}const Y={...h.addCustom("getMany",(e,t,o,i)=>e.get(z(t,o,i)),e=>e.map(t=>new j(t)))},G=U.custom(Y.getMany),J=O({name:"FSMetaHistory",components:{FSMetaValue:V,FSButton:C,FSDialog:S},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=L(),{fetch:o,entity:i}=G(),p=E(!1);return $(()=>e.entityId,async(u,r)=>{w.isEqual(u,r)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{props:e,customPropertyValues:i,dialog:p,epochToLongTimeFormat:t}}});function K(e,t,o,i,p,u){return m(),y(d,null,[a(C,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=r=>e.dialog=!e.dialog)},null,8,["label"]),a(S,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=r=>e.dialog=r)},{body:n(()=>[a(f,null,{default:n(()=>[(m(!0),y(d,null,I(e.customPropertyValues,(r,M)=>(m(),R(k,{key:M},{default:n(()=>[a(A,null,{default:n(()=>[q(H(e.epochToLongTimeFormat(r.timestamp)),1)]),_:2},1024),a(f,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[a(V,{meta:{code:r.value},customProperty:e.props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const b=v(J,[["render",K]]),ke={title:"Core/Components/CustomProperties/MetaHistory",component:b,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:x.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:c.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:c.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:B.Model},render:e=>({components:{FSMetaHistory:b},setup(){return{args:e}},template:`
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
