import{aa as w,c,af as q,ag as F,ai as f,m as D,am as V,ar as E,as as H,at as B,b as d,an as T,ao as U,A as O,a7 as P}from"./iframe-CqaQTXhi.js";import{_ as R}from"./FSRouterLink-Bcec8x0Q.js";import{_ as x}from"./FSSpan-Cigt6HQ5.js";import{C as W,u as N}from"./useColors-CW83VpO0.js";import{u as A}from"./useBreakpoints-7I0ayDPc.js";import{u as G}from"./useSlots-j8gPBmhn.js";import{c as j}from"./vueWarnings-jehrWq8U.js";import{F as z}from"./FSCol-Cwu5D1SH.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CTi5GDz8.js";const K=w({name:"FSLink",components:{FSRouterLink:R,FSSpan:x},props:{label:{type:String,required:!1,default:null},to:{type:[String,Object],required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:W.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=A(),{getColors:l}=N(),{slots:i}=G(),r=c(()=>l(e.color)),u=c(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.dark,...a.value}}}),p=c(()=>{const t=["fs-link",e.font];return i.default||t.push("fs-span-pre-wrap"),e.lineClamp>1?t.push("fs-span-line-clamp"):e.ellipsis&&t.push("fs-span-ellipsis"),t});return{props:e,classes:p,style:u}}});function M(e,a,l,i,r,u){return V(),F(R,D({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:f(p=>[E(e.$slots,"default",H(B(p)),()=>[d(x,null,{default:f(()=>[T(U(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const g=q(K,[["render",M]]),Y=w({name:"LinkVariations"});function I(e,a,l,i,r,u){return V(),F(z,{gap:"30px"},{default:f(()=>[d(g,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),d(g,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const J=q(Y,[["render",I]]),Q=`<template>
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
`;P();const{expect:h}=__STORYBOOK_MODULE_TEST__,ie={title:"Shared/Components/Link",component:g,tags:["autodocs"],argTypes:{}},s={args:{label:"Dative",href:"https://dative-gpi.com"}},n={render:()=>O(J),parameters:{controls:{disable:!0},docs:{source:{code:Q}}}};let m;const o={args:{label:"Home",to:"/"},beforeEach:()=>(m=j(),m.restore),play:async({canvas:e})=>{await h(await e.findByRole("link",{name:"Home"})).toHaveAttribute("href"),await h(m.messages()).toEqual([])}},ue=["Default","Variations","ToPath"];var S,k,y;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(y=(k=s.parameters)==null?void 0:k.docs)==null?void 0:y.source}}};var b,v,_;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(_=(v=n.parameters)==null?void 0:v.docs)==null?void 0:_.source}}};var L,C,$;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
