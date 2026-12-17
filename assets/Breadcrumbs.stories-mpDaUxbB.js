import{ag as p,al as b,as as f,am as S,ao as F,b as r,B}from"./iframe-CHdT1Dsh.js";import{_ as a}from"./FSBreadcrumbs-CIywXjKD.js";import{F as h}from"./FSCol-TykoByYv.js";import"./preload-helper-Dp1pzeXC.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSIcon-CVpC2YIh.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./router-BJ_66DnL.js";import"./density-nJawhpsL.js";import"./rounded-CgkkBhiK.js";import"./VDefaultsProvider-Ddjv852W.js";const g=p({name:"BreadcrumbsStandard",setup(){return{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}}});function _(e,c,u,L,w,y){return f(),S(h,null,{default:F(()=>[r(a,{items:e.items1},null,8,["items"]),r(a,{items:e.items2},null,8,["items"]),r(a,{items:e.items3},null,8,["items"])]),_:1})}const C=b(g,[["render",_]]),k=`<template>
  <FSCol>
    <FSBreadcrumbs
      :items="items1"
    />
    <FSBreadcrumbs
      :items="items2"
    />
    <FSBreadcrumbs
      :items="items3"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "BreadcrumbsStandard",
  setup() {
    const items1 = [
      { title: "First (clickable)", disabled: false, to: "/first" },
      { title: "Second (disabled)", disabled: true },
      { title: "Third (clickable)", disabled: false, to: "/third" },
      { title: "Last (active)", disabled: true }
    ];
    const items2 = [
      { title: "First",  disabled: false, to: "/first" },
      { title: "Second", disabled: true },
      { title: "Last with a really long name", disabled: true }
    ];
    const items3 = [
      { title: "First", disabled: false, to: "/first" },
      { title: "Second with a really long name", disabled: true },
      { title: "Last", disabled: true }
    ];

    return {
      items1,
      items2,
      items3
    };
  }
});
<\/script>
`,P={title:"Shared/Components/Breadcrumbs",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{items:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!1,to:"/second"},{title:"Last",disabled:!0}]}},s={render:()=>B(C),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},Q=["Default","Standard"];var i,n,d;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    items: [
      { title: "First", disabled: false, to: "/first" },
      { title: "Second", disabled: false, to: "/second" },
      { title: "Last", disabled: true }
    ]
  }
}`,...(d=(n=t.parameters)==null?void 0:n.docs)==null?void 0:d.source}}};var o,l,m;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => h(BreadcrumbsStandard),
  parameters: { controls: { disable: true }, docs: { source: { code: BreadcrumbsStandardSource } } }
}`,...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};export{t as Default,s as Standard,Q as __namedExportsOrder,P as default};
