import{ac as p,ah as b,ao as f,ai as S,ak as F,b as r,A as h}from"./iframe-BWkz3moe.js";import{_ as a}from"./FSBreadcrumbs-CKa5pHrZ.js";import{F as B}from"./FSCol-DNgwMTem.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-DNuaPEmR.js";import"./useBreakpoints-B_E0ZNeP.js";import"./useSlots-fY0k5LI2.js";import"./FSIcon-DylxsUMw.js";import"./useColors-BZLP6eyM.js";import"./css-DthV2IIm.js";import"./VIcon-ni9uYMG4.js";import"./color-DNw7zZea.js";import"./size-MudPYcKk.js";import"./router-0W64Gj1q.js";import"./density-D00MT1Gd.js";import"./rounded-E0l9Ck73.js";import"./VDefaultsProvider-DQoZsRbw.js";const g=p({name:"BreadcrumbsStandard",setup(){return{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}}});function _(e,c,u,L,w,y){return f(),S(B,null,{default:F(()=>[r(a,{items:e.items1},null,8,["items"]),r(a,{items:e.items2},null,8,["items"]),r(a,{items:e.items3},null,8,["items"])]),_:1})}const k=b(g,[["render",_]]),C=`<template>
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
`,K={title:"Shared/Components/Breadcrumbs",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{items:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!1,to:"/second"},{title:"Last",disabled:!0}]}},s={render:()=>h(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}}},M=["Default","Standard"];var i,n,d;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};export{t as Default,s as Standard,M as __namedExportsOrder,K as default};
