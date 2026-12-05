import{ac as w,c,ah as q,ai as F,ak as f,m as D,ao as V,at as E,au as H,av as B,b as d,ap as T,aq as U,A as O,a9 as P}from"./iframe-BWkz3moe.js";import{_ as R}from"./FSRouterLink-BKlGeId2.js";import{_ as x}from"./FSSpan-DNuaPEmR.js";import{C as W,u as N}from"./useColors-BZLP6eyM.js";import{u as A}from"./useBreakpoints-B_E0ZNeP.js";import{u as G}from"./useSlots-fY0k5LI2.js";import{c as j}from"./vueWarnings-D2VQP13x.js";import{F as z}from"./FSCol-DNgwMTem.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DthV2IIm.js";const K=w({name:"FSLink",components:{FSRouterLink:R,FSSpan:x},props:{label:{type:String,required:!1,default:null},to:{type:[String,Object],required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:W.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=A(),{getColors:l}=N(),{slots:i}=G(),t=c(()=>l(e.color)),u=c(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":t.value.dark,...a.value}}}),p=c(()=>{const r=["fs-link",e.font];return i.default||r.push("fs-span-pre-wrap"),e.lineClamp>1?r.push("fs-span-line-clamp"):e.ellipsis&&r.push("fs-span-ellipsis"),r});return{props:e,classes:p,style:u}}});function M(e,a,l,i,t,u){return V(),F(R,D({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:f(p=>[E(e.$slots,"default",H(B(p)),()=>[d(x,null,{default:f(()=>[T(U(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const g=q(K,[["render",M]]),Y=w({name:"LinkVariations"});function I(e,a,l,i,t,u){return V(),F(z,{gap:"30px"},{default:f(()=>[d(g,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),d(g,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const J=q(Y,[["render",I]]),Q=`<template>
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
`;P();const{expect:h}=__STORYBOOK_MODULE_TEST__,ie={title:"Shared/Components/Link",component:g,tags:["autodocs"],argTypes:{}},s={args:{label:"Dative",href:"https://dative-gpi.com"}},n={render:()=>O(J),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}};let m;const o={args:{label:"Home",to:"/"},beforeEach:()=>(m=j(),m.restore),play:async({canvas:e})=>{await h(await e.findByRole("link",{name:"Home"})).toHaveAttribute("href"),await h(m.messages()).toEqual([])}},ue=["Default","Variations","ToPath"];var S,k,v;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(v=(k=s.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};var y,b,_;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(_=(b=n.parameters)==null?void 0:b.docs)==null?void 0:_.source}}};var L,C,$;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    label: "Home",
    to: "/"
  },
  beforeEach: () => {
    pathWarnings = captureVueWarnings();
    return pathWarnings.restore;
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("link", { name: "Home" })).toHaveAttribute("href");
    await expect(pathWarnings.messages()).toEqual([]);
  }
}`,...($=(C=o.parameters)==null?void 0:C.docs)==null?void 0:$.source}}};export{s as Default,o as ToPath,n as Variations,ue as __namedExportsOrder,ie as default};
