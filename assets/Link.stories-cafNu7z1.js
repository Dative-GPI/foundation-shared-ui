import{ad as S,c as n,ae as y,af as k,ah as u,m as h,al as v,am as L,ar as b,as as C,at as F,b as q,an as _,ao as w}from"./iframe-DXtIDDGi.js";import{F as $}from"./FSRouterLink-CJmS8FXl.js";import{_ as d}from"./FSSpan-Bp9Bjgpc.js";import{C as R,u as x}from"./useColors-DbidNPa-.js";import{u as U}from"./useBreakpoints-NU2m1vFX.js";import{u as B}from"./useSlots-DAYNJ7Da.js";import"./preload-helper-Dp1pzeXC.js";const N=S({name:"FSLink",components:{FSRouterLink:$,FSSpan:d},props:{label:{type:String,required:!1,default:null},to:{type:Object,required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:R.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:s}=U(),{getColors:o}=x(),{slots:l}=B(),t=n(()=>o(e.color)),i=n(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.base,...s.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.light,...s.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.dark,...s.value}}});return{classes:n(()=>{const a=["fs-link",e.font];return l.default||a.push("fs-span-pre-wrap"),e.lineClamp>1?a.push("fs-span-line-clamp"):e.ellipsis&&a.push("fs-span-ellipsis"),a}),style:i}}});function O(e,s,o,l,t,i){const p=v("FSRouterLink");return L(),k(p,h({to:e.$props.to,href:e.$props.href,class:e.classes,style:e.style},e.$attrs),{default:u(a=>[b(e.$slots,"default",C(F(a)),()=>[q(d,null,{default:u(()=>[_(w(e.$props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const g=y(N,[["render",O]]),H={title:"Shared/Components/Link",component:g,tags:["autodocs"],argTypes:{}},r={args:{},render:(e,{argTypes:s})=>({components:{FSLink:g},props:Object.keys(s),setup(){return{...e}},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSLink
          :to="{ name: 'Home', query: { search: 'Device' } }"
          label="Using RouteLocation from vue-router"
        />
        <FSLink
          href="https://www.google.fr"
          label="Using Google URL"
        />
      </div>
    `})},z=["Variations"];var c,f,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
  },
  render: (args, { argTypes }) => ({
    components: { FSLink },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSLink
          :to="{ name: 'Home', query: { search: 'Device' } }"
          label="Using RouteLocation from vue-router"
        />
        <FSLink
          href="https://www.google.fr"
          label="Using Google URL"
        />
      </div>
    \`,
  })
}`,...(m=(f=r.parameters)==null?void 0:f.docs)==null?void 0:m.source}}};export{r as Variations,z as __namedExportsOrder,H as default};
