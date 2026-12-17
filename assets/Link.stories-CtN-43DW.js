import{ag as f,al as h,as as b,am as v,ao as L,b as n,B as _,s as k}from"./iframe-B4pK-IKK.js";import{F as t}from"./FSLink-BG2sk0AC.js";import{F as S}from"./FSCol-BoTXoxNu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRouterLink-MniU8QuP.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useBreakpoints-CU-rq_Bp.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";const x=f({name:"LinkVariations"});function w(e,F,H,$,D,R){return b(),v(S,{gap:"30px"},{default:L(()=>[n(t,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),n(t,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const y=h(x,[["render",w]]),V=`<template>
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
`;k();const{expect:C}=__STORYBOOK_MODULE_TEST__,N={title:"Shared/Components/Link",component:t,tags:["autodocs"],argTypes:{}},o={args:{label:"Dative",href:"https://dative-gpi.com"}},a={render:()=>_(y),parameters:{controls:{disable:!0},docs:{source:{code:V}}}},r={args:{label:"Home",to:"/"},play:async({canvas:e})=>{await C(await e.findByRole("link",{name:"Home"})).toHaveAttribute("href")}},Y=["Default","Variations","ToPath"];var s,i,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(c=(i=o.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,p,m;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(m=(p=a.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,d,g;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    label: "Home",
    to: "/"
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole("link", { name: "Home" })).toHaveAttribute("href");
  }
}`,...(g=(d=r.parameters)==null?void 0:d.docs)==null?void 0:g.source}}};export{o as Default,r as ToPath,a as Variations,Y as __namedExportsOrder,N as default};
