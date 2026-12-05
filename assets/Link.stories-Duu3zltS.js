import{ac as C,c as p,ah as $,ai as w,ak as m,m as V,ao as F,at as x,au as D,av as H,b as f,ap as B,aq as T,A as U,a9 as O}from"./iframe-ExwPJFd7.js";import{_ as q}from"./FSRouterLink-BeiiLHHl.js";import{_ as R}from"./FSSpan-DbrC5Ip0.js";import{C as P,u as E}from"./useColors-Chewymdx.js";import{u as N}from"./useBreakpoints-Doc62VyH.js";import{u as A}from"./useSlots-fL82tTrx.js";import{F as G}from"./FSCol-OvhJ4lbn.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B2WhetwD.js";const j=C({name:"FSLink",components:{FSRouterLink:q,FSSpan:R},props:{label:{type:String,required:!1,default:null},to:{type:[String,Object],required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:P.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=N(),{getColors:l}=E(),{slots:i}=A(),t=p(()=>l(e.color)),u=p(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.dark,...a.value}}}),c=p(()=>{const r=["fs-link",e.font];return i.default||r.push("fs-span-pre-wrap"),e.lineClamp>1?r.push("fs-span-line-clamp"):e.ellipsis&&r.push("fs-span-ellipsis"),r});return{props:e,classes:c,style:u}}});function z(e,a,l,i,t,u){return F(),w(q,V({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:m(c=>[x(e.$slots,"default",D(H(c)),()=>[f(R,null,{default:m(()=>[B(T(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const d=$(j,[["render",z]]),K=C({name:"LinkVariations"});function M(e,a,l,i,t,u){return F(),w(G,{gap:"30px"},{default:m(()=>[f(d,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),f(d,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const Y=$(K,[["render",M]]),I=`<template>
  <FSCol
    gap="30px"
  >
    <FSLink
      :to="{ name: 'Home', query: { search: 'Device' } }"
      :label="$tr('ui.examples.using-routelocation-from-vue-router', 'Using RouteLocation from vue-router')"
    />
    <FSLink
      href="https://www.google.fr"
      :label="$tr('ui.examples.using-google-url', 'Using Google URL')"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "LinkVariations"
});
<\/script>
`;O();const{expect:J}=__STORYBOOK_MODULE_TEST__,se={title:"Shared/Components/Link",component:d,tags:["autodocs"],argTypes:{}},o={args:{label:"Dative",href:"https://dative-gpi.com"}},s={render:()=>U(Y),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},n={args:{label:"Home",to:"/"},play:async({canvas:e})=>{await J(await e.findByRole("link",{name:"Home"})).toHaveAttribute("href")}},ne=["Default","Variations","ToPath"];var g,S,h;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(h=(S=o.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};var k,v,y;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(y=(v=s.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var b,_,L;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Home",
    to: "/"
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("link", { name: "Home" })).toHaveAttribute("href");
  }
}`,...(L=(_=n.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};export{o as Default,n as ToPath,s as Variations,ne as __namedExportsOrder,se as default};
