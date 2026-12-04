var O=Object.defineProperty;var E=(e,t,o)=>t in e?O(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var m=(e,t,o)=>E(e,typeof t!="symbol"?t+"":t,o);import{aZ as _,ad as $,r as v,Q as w,_ as I,ae as D,aj as c,b as r,ah as n,F as f,al as p,am as u,aw as R,af as q,an as H,ao as L}from"./iframe-BA_5j3Yx.js";import{F as V}from"./FSButton-KNHNJCt6.js";import{F as U}from"./FSDialog-DDis1LZv.js";import{F as N,a as F}from"./FSMetaValue-NY3o59Mu.js";import{u as k}from"./useDateFormat-CSG9dFK0.js";import{C as A}from"./composableFactory-dL1w0j3x.js";import{C as B}from"./base-D9UyQI5D.js";import{i as x}from"./datesTools-DpylUQoJ.js";import{F as g}from"./FSCol-DsQBcOF1.js";import{F as j}from"./FSRow-DXg4tkDj.js";import{E as z}from"./applications-WAjZkOx7.js";import{P as Q}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./useColors-DoMEMiiA.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useSlots-198ZAz2t.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./useDateExpression-Br8dPthW.js";import"./FSIconCheck-BVx1YIjJ.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const Y=(e,t,o)=>`${B()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class Z{constructor(t){m(this,"value");m(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?x(t.timestamp):null}}const G={..._.addCustom("getMany",(e,t,o,i)=>e.get(Y(t,o,i)),e=>e.map(t=>new Z(t)))},J=A.custom(G.getMany),K=$({name:"FSMetaHistory",components:{FSMetaValue:N,FSButton:V,FSDialog:U},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=k(),{fetch:o,entity:i}=J(),y=v(!1);return w(()=>e.entityId,async(d,l)=>{I.isEqual(d,l)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{customPropertyValues:i,dialog:y,epochToLongTimeFormat:t}}});function W(e,t,o,i,y,d){const l=p("FSText"),b=p("FSMetaValue"),P=p("FSDialog");return u(),c(f,null,[r(V,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=a=>e.dialog=!e.dialog)},null,8,["label"]),r(P,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=a=>e.dialog=a)},{body:n(()=>[r(g,null,{default:n(()=>[(u(!0),c(f,null,R(e.customPropertyValues,(a,h)=>(u(),q(j,{key:h},{default:n(()=>[r(l,null,{default:n(()=>[H(L(e.epochToLongTimeFormat(a.timestamp)),1)]),_:2},1024),r(g,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[r(b,{meta:{code:a.value},customProperty:e.$props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const M=D(K,[["render",W]]),Be={title:"Core/Components/CustomProperties/MetaHistory",component:M,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:Q.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:F.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:F.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:z.Model},render:e=>({components:{FSMetaHistory:M},setup(){return{args:e}},template:`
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
