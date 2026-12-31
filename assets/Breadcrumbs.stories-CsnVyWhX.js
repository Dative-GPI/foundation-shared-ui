import{ah as p,am as b,at as f,an as S,ap as F,b as r,B as h}from"./iframe-Bla3ysyI.js";import{_ as a}from"./FSBreadcrumbs-stuGeOGe.js";import{F as B}from"./FSCol-DWOHqMvw.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSpan-CIFcnJ1k.js";import"./useSlots-Dc3WPIvm.js";import"./useTextFonts-DFqoQwgg.js";import"./useBreakpoints-C-_RovfE.js";import"./FSIcon-BDu9pm0c.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./router-BMmDtuRO.js";import"./density-Bkl6-puU.js";import"./rounded-BXn8TchD.js";import"./VDefaultsProvider-DThSxL_X.js";const g=p({name:"BreadcrumbsStandard",setup(){return{items1:[{title:"First (clickable)",disabled:!1,to:"/first"},{title:"Second (disabled)",disabled:!0},{title:"Third (clickable)",disabled:!1,to:"/third"},{title:"Last (active)",disabled:!0}],items2:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!0},{title:"Last with a really long name",disabled:!0}],items3:[{title:"First",disabled:!1,to:"/first"},{title:"Second with a really long name",disabled:!0},{title:"Last",disabled:!0}]}}});function _(e,c,u,L,w,y){return f(),S(B,null,{default:F(()=>[r(a,{items:e.items1},null,8,["items"]),r(a,{items:e.items2},null,8,["items"]),r(a,{items:e.items3},null,8,["items"])]),_:1})}const C=b(g,[["render",_]]),k=`<template>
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
`,M={title:"Shared/Components/Breadcrumbs",component:a,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{items:[{title:"First",disabled:!1,to:"/first"},{title:"Second",disabled:!1,to:"/second"},{title:"Last",disabled:!0}]}},s={render:()=>h(C),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},P=["Default","Standard"];var i,n,d;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};export{t as Default,s as Standard,P as __namedExportsOrder,M as default};
