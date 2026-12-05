import{aa as y,c as p,af as b,ag as C,ai as c,m as F,am as L,ar as q,as as V,at as w,b as m,an as D,ao as R,A as x}from"./iframe-De564Lvy.js";import{_}from"./FSRouterLink-DPG4bpex.js";import{_ as $}from"./FSSpan-NdrW4Ufv.js";import{C as U,u as B}from"./useColors-BWhAc6hj.js";import{u as N}from"./useBreakpoints-B_yvx5Ag.js";import{u as P}from"./useSlots-BcFBxyLv.js";import{F as E}from"./FSCol-DWYCFRJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B2gyzWSq.js";const G=y({name:"FSLink",components:{FSRouterLink:_,FSSpan:$},props:{label:{type:String,required:!1,default:null},to:{type:Object,required:!1,default:null},href:{type:String,required:!1,default:null},font:{type:String,required:!1,default:"text-body"},lineClamp:{type:Number,required:!1,default:1},ellipsis:{type:Boolean,required:!1,default:!0},color:{type:String,required:!1,default:U.Primary},variant:{type:String,required:!1,default:"dark"}},setup(e){const{fontStyles:a}=N(),{getColors:n}=B(),{slots:l}=P(),r=p(()=>n(e.color)),i=p(()=>{switch(e.variant){case"base":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.base,...a.value};case"light":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.light,...a.value};case"dark":return{"--fs-span-line-clamp":e.lineClamp.toString(),"--fs-link-color":r.value.dark,...a.value}}}),u=p(()=>{const t=["fs-link",e.font];return l.default||t.push("fs-span-pre-wrap"),e.lineClamp>1?t.push("fs-span-line-clamp"):e.ellipsis&&t.push("fs-span-ellipsis"),t});return{props:e,classes:u,style:i}}});function H(e,a,n,l,r,i){return L(),C(_,F({to:e.props.to,href:e.props.href,class:e.classes,style:e.style},e.$attrs),{default:c(u=>[q(e.$slots,"default",V(w(u)),()=>[m($,null,{default:c(()=>[D(R(e.props.label),1)]),_:1})])]),_:3},16,["to","href","class","style"])}const f=b(G,[["render",H]]),O=y({name:"LinkVariations"});function T(e,a,n,l,r,i){return L(),C(E,{gap:"30px"},{default:c(()=>[m(f,{to:{name:"Home",query:{search:"Device"}},label:e.$tr("ui.examples.using-routelocation-from-vue-router","Using RouteLocation from vue-router")},null,8,["label"]),m(f,{href:"https://www.google.fr",label:e.$tr("ui.examples.using-google-url","Using Google URL")},null,8,["label"])]),_:1})}const j=b(O,[["render",T]]),z=`<template>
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
`,Z={title:"Shared/Components/Link",component:f,tags:["autodocs"],argTypes:{}},s={args:{label:"Dative",href:"https://dative-gpi.com"}},o={render:()=>x(j),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},ee=["Default","Variations"];var d,g,S;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: "Dative",
    href: "https://dative-gpi.com"
  }
}`,...(S=(g=s.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var h,k,v;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => h(LinkVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: LinkVariationsSource } } }
}`,...(v=(k=o.parameters)==null?void 0:k.docs)==null?void 0:v.source}}};export{s as Default,o as Variations,ee as __namedExportsOrder,Z as default};
