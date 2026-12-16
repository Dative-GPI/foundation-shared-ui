import{af as C,c as p,ak as $,al as w,an as m,m as V,ar as F,aw as x,ax as B,ay as D,b as f,as as H,at as T,B as U,s as O}from"./iframe-N_eZX91G.js";import{_ as q}from"./FSRouterLink-DAiQaDKM.js";import{_ as R}from"./FSSpan-CxZdmX1U.js";import{C as P,u as E}from"./useColors-DCqw6_4O.js";import{u as N}from"./useBreakpoints-YVsobryZ.js";import{u as A}from"./useSlots-BQMmUBEX.js";import{F as G}from"./FSCol-Bs5xjseE.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B6jVcL5O.js";const j=C({name:"FSLink",components:{FSRouterLink:q,FSSpan:R},props:{label:{type:String,required:!1,default:null},to:{type:[String,Object],required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:P.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=N(),{getColors:l}=E(),{slots:i}=A(),t=p(()=>l(e.color)),u=p(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.dark,...a.value}}}),c=p(()=>{const r=["fs-link",e.font];return i.default||r.push("fs-span-pre-wrap"),e.lineClamp>1?r.push("fs-span-line-clamp"):e.ellipsis&&r.push("fs-span-ellipsis"),r});return{props:e,classes:c,style:u}}});function z(e,a,l,i,t,u){return F(),w(q,V({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:m(c=>[x(e.$slots,"default",B(D(c)),()=>[f(R,null,{default:m(()=>[H(T(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const d=$(j,[["render",z]]),K=C({name:"LinkVariations"});function M(e,a,l,i,t,u){return F(),w(G,{gap:"30px"},{default:m(()=>[f(d,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),f(d,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const Y=$(K,[["render",M]]),I=`<template>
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
`;O();const{expect:J}=__STORYBOOK_MODULE_TEST__,oe={title:"Shared/Components/Link",component:d,tags:["autodocs"],argTypes:{}},s={args:{label:"Dative",href:"https://dative-gpi.com"}},o={render:()=>U(Y),parameters:{controls:{disable:!0},docs:{source:{code:I}}}},n={args:{label:"Home",to:"/"},play:async({canvas:e})=>{await J(await e.findByRole("link",{name:"Home"})).toHaveAttribute("href")}},ne=["Default","Variations","ToPath"];var g,S,h;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(h=(S=s.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};var k,y,v;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(v=(y=o.parameters)==null?void 0:y.docs)==null?void 0:v.source}}};var b,_,L;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    label: "Home",
    to: "/"
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("link", { name: "Home" })).toHaveAttribute("href");
  }
}`,...(L=(_=n.parameters)==null?void 0:_.docs)==null?void 0:L.source}}};export{s as Default,n as ToPath,o as Variations,ne as __namedExportsOrder,oe as default};
