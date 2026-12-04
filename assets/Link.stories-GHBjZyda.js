import{af as S,c as r,ag as y,ah as k,aj as u,m as h,an as v,ao as L,at as b,au as C,av as F,b as q,ap as _,aq as w}from"./iframe-C6XcUpek.js";import{F as $}from"./FSRouterLink-C1FAT5Cs.js";import{_ as d}from"./FSSpan-CZVQP_Q4.js";import{C as R,u as x}from"./useColors-B7w7mNm3.js";import{u as U}from"./useBreakpoints-jluQhiiN.js";import{u as j}from"./useSlots-q4jxVzfx.js";import"./preload-helper-Dp1pzeXC.js";const B=S({name:"FSLink",components:{FSRouterLink:$,FSSpan:d},props:{label:{type:String,required:!1,default:null},to:{type:Object,required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:R.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=U(),{getColors:o}=x(),{slots:l}=j(),t=r(()=>o(e.color)),i=r(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.dark,...a.value}}});return{classes:r(()=>{const s=["fs-link",e.font];return l.default||s.push("fs-span-pre-wrap"),e.lineClamp>1?s.push("fs-span-line-clamp"):e.ellipsis&&s.push("fs-span-ellipsis"),s}),style:i}}});function N(e,a,o,l,t,i){const p=v("FSRouterLink");return L(),k(p,h({to:e.$props.to,href:e.$props.href,class:e.classes,style:e.style},e.$attrs),{default:u(s=>[b(e.$slots,"default",C(F(s)),()=>[q(d,null,{default:u(()=>[_(w(e.$props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const g=y(B,[["render",N]]),T={title:"Shared/Components/Link",component:g,tags:["autodocs"],argTypes:{}},n={args:{},render:e=>({components:{FSLink:g},props:Object.keys(e),setup(){return{...e}},template:`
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
    `})},z=["Variations"];var c,f,m;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
  },
  render: (args) => ({
    components: { FSLink },
    props: Object.keys(args),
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
}`,...(m=(f=n.parameters)==null?void 0:f.docs)==null?void 0:m.source}}};export{n as Variations,z as __namedExportsOrder,T as default};
