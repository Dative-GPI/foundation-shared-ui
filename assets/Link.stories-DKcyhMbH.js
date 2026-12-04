import{aa as y,c as o,ag as k,ah as h,aj as u,m as v,an as b,as as L,at as C,au as F,b as _,ao as q,ap as w}from"./iframe-D8phHAxG.js";import{_ as d}from"./FSRouterLink-BSVYE6Pe.js";import{_ as g}from"./FSSpan-5deBeXaD.js";import{C as R,u as x}from"./useColors-DVdtQ7FF.js";import{u as U}from"./useBreakpoints-8x5inhSQ.js";import{u as $}from"./useSlots-BbVg3zx4.js";import"./preload-helper-Dp1pzeXC.js";const j=y({name:"FSLink",components:{FSRouterLink:d,FSSpan:g},props:{label:{type:String,required:!1,default:null},to:{type:Object,required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:R.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:s}=U(),{getColors:l}=x(),{slots:i}=$(),a=o(()=>l(e.color)),p=o(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":a.value.base,...s.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":a.value.light,...s.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":a.value.dark,...s.value}}}),n=o(()=>{const t=["fs-link",e.font];return i.default||t.push("fs-span-pre-wrap"),e.lineClamp>1?t.push("fs-span-line-clamp"):e.ellipsis&&t.push("fs-span-ellipsis"),t});return{props:e,classes:n,style:p}}});function B(e,s,l,i,a,p){return b(),h(d,v({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:u(n=>[L(e.$slots,"default",C(F(n)),()=>[_(g,null,{default:u(()=>[q(w(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const S=k(j,[["render",B]]),H={title:"Shared/Components/Link",component:S,tags:["autodocs"],argTypes:{}},r={args:{},render:e=>({components:{FSLink:S},props:Object.keys(e),setup(){return{...e}},template:`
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
    `})},T=["Variations"];var c,f,m;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(m=(f=r.parameters)==null?void 0:f.docs)==null?void 0:m.source}}};export{r as Variations,T as __namedExportsOrder,H as default};
