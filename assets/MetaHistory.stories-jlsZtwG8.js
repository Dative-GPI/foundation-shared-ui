var P=Object.defineProperty;var h=(e,t,o)=>t in e?P(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var l=(e,t,o)=>h(e,typeof t!="symbol"?t+"":t,o);import{a_ as O,aa as E,r as v,Q as _,_ as $,ag as w,al as y,b as a,aj as n,F as d,an as m,av as I,ah as R,ao as q,ap as H}from"./iframe-D8phHAxG.js";import{F as C}from"./FSButton-DWPN6ylZ.js";import{F as V}from"./FSDialog-gdO5dJSX.js";import{_ as S,F as c}from"./FSMetaValue-7PUOdayS.js";import{u as L}from"./useDateFormat-Cvbeu5Fd.js";import{C as U}from"./composableFactory-CmxYIqxe.js";import{C as D}from"./base-CEp_TJuG.js";import{i as N}from"./datesTools-DpylUQoJ.js";import{F as f}from"./FSCol-BbYZQNrG.js";import{F as k}from"./FSRow-DNEYkt72.js";import{F as A}from"./FSText-BQXKAHto.js";import{E as B}from"./applications-WAjZkOx7.js";import{P as j}from"./customProperties-DqkON8hk.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSSpan-5deBeXaD.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSIcon-CZJwt2jm.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./useDateExpression-pxlDYrDx.js";import"./FSIconCheck-CeHp2RIw.js";import"./startOfWeek-uXTpkxA4.js";import"./startOfDay-C4pDH4rb.js";const x=(e,t,o)=>`${D()}/custom-property-values/${encodeURIComponent(e)}/${encodeURIComponent(t)}/${encodeURIComponent(o)}`;class z{constructor(t){l(this,"value");l(this,"timestamp");this.value=t.value,this.timestamp=t.timestamp?N(t.timestamp):null}}const Q={...O.addCustom("getMany",(e,t,o,i)=>e.get(x(t,o,i)),e=>e.map(t=>new z(t)))},Y=U.custom(Q.getMany),G=E({name:"FSMetaHistory",components:{FSMetaValue:S,FSButton:C,FSDialog:V},props:{customProperty:{type:Object,required:!0},entityType:{type:Number,required:!0},entityId:{type:String,required:!0}},setup(e){const{epochToLongTimeFormat:t}=L(),{fetch:o,entity:i}=Y(),p=v(!1);return _(()=>e.entityId,async(u,r)=>{$.isEqual(u,r)||await o(e.entityType,e.entityId,e.customProperty.code)},{immediate:!0}),{props:e,customPropertyValues:i,dialog:p,epochToLongTimeFormat:t}}});function J(e,t,o,i,p,u){return m(),y(d,null,[a(C,{prependIcon:"mdi-history",label:e.$tr("ui.common.history","History"),onClick:t[0]||(t[0]=r=>e.dialog=!e.dialog)},null,8,["label"]),a(V,{width:"500px",label:e.$tr("ui.common.history","History"),modelValue:e.dialog,"onUpdate:modelValue":t[1]||(t[1]=r=>e.dialog=r)},{body:n(()=>[a(f,null,{default:n(()=>[(m(!0),y(d,null,I(e.customPropertyValues,(r,M)=>(m(),R(k,{key:M},{default:n(()=>[a(A,null,{default:n(()=>[q(H(e.epochToLongTimeFormat(r.timestamp)),1)]),_:2},1024),a(f,{padding:"0 8px 0 0",align:"center-right"},{default:n(()=>[a(S,{meta:{code:r.value},customProperty:e.props.customProperty},null,8,["meta","customProperty"])]),_:2},1024)]),_:2},1024))),128))]),_:1})]),_:1},8,["label","modelValue"])],64)}const b=w(G,[["render",J]]),ke={title:"Core/Components/CustomProperties/MetaHistory",component:b,tags:["autodocs"],argTypes:{}},s={args:{customProperty:{id:"1",code:"code",label:"Number",categoryLabel:"Category",index:0,entity:1,dataType:j.Number,readOnlyCore:!1,readOnlyAdmin:!1,defaultValue:"",history:!1,historySize:0,colorful:!0,colorMap:[{priority:1,filterType:c.MoreOrEqual,filterValues:["5"],color:"#0000FF"},{priority:2,filterType:c.MoreOrEqual,filterValues:["50"],color:"#FF0000"}],useOnlyAllowedValues:!1,allowedValues:{}},entityId:"1",entityType:B.Model},render:e=>({components:{FSMetaHistory:b},setup(){return{args:e}},template:`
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
