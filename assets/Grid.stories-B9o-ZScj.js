import{aa as v,ag as F,an as P,ah as g,aj as e,b as s,ao as o,ap as m,A as h}from"./iframe-Cj2ttLEu.js";import{F as S}from"./FSGrid-DYTD0YPg.js";import{F as x}from"./FSCol-DHHZv121.js";import{F as l}from"./FSIcon-BBsQHmYN.js";import{F as G}from"./FSRow-BSlmTsCq.js";import"./preload-helper-Dp1pzeXC.js";import"./FSText-CsyEJBoc.js";import"./useColors-nOdo2XZ2.js";import"./useBreakpoints-AKP3XcxB.js";import"./useSlots-BCLRn2H4.js";import"./css-DsfpuPmX.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";const V=v({name:"GridVariations",setup(){return{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"},{label:"Permission 4",code:"permission4",value:"4"},{label:"Permission 5",code:"permission5",value:"5"}]}}});function _(t,i,w,I,$,D){return P(),g(x,{gap:"10px"},{default:e(()=>[s(G,{gap:"10px",wrap:!1},{default:e(()=>[s(S,{items:t.items},{header:e(({item:n})=>[o(m(n.label),1)]),"item-end":e(({item:n})=>[o(m(n.value),1)]),"header.permission1":e(({item:n})=>[s(l,null,{default:e(()=>[...i[0]||(i[0]=[o(" mdi-check-circle ",-1)])]),_:1})]),"item-end.permission1":e(({item:n})=>[s(l,null,{default:e(()=>[...i[1]||(i[1]=[o(" mdi-check-circle ",-1)])]),_:1})]),_:1},8,["items"])]),_:1})]),_:1})}const C=F(V,[["render",_]]),k=`<template>
  <FSCol
    gap="10px"
  >
    <FSRow
      gap="10px"
      :wrap="false"
    >
      <FSGrid
        :items="items"
      >
        <template
          #header="{ item }"
        >
          {{ item.label }}
        </template>
        <template
          #item-end="{ item }"
        >
          {{ item.value }}
        </template>
        <template
          #header.permission1="{ item }"
        >
          <FSIcon>
            mdi-check-circle
          </FSIcon>
        </template>
        <template
          #item-end.permission1="{ item }"
        >
          <FSIcon>
            mdi-check-circle
          </FSIcon>
        </template>
      </FSGrid>
    </FSRow>
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "GridVariations",
  setup() {
    const items = [{
      label: "Permission 1",
      code: "permission1",
      value: "1"
    }, {
      label: "Permission 2",
      code: "permission2",
      value: "2"
    }, {
      label: "Permission 3",
      code: "permission3",
      value: "3"
    }, {
      label: "Permission 4",
      code: "permission4",
      value: "4"
    }, {
      label: "Permission 5",
      code: "permission5",
      value: "5"
    }];

    return {
      items
    };
  }
});
<\/script>
`,K={title:"Shared/Components/Lists/Grid",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"}]}},a={render:()=>h(C),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},M=["Default","Variations"];var p,c,d;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    items: [
      { label: "Permission 1", code: "permission1", value: "1" },
      { label: "Permission 2", code: "permission2", value: "2" },
      { label: "Permission 3", code: "permission3", value: "3" }
    ]
  }
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var u,f,b;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => h(GridVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GridVariationsSource } } }
}`,...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{r as Default,a as Variations,M as __namedExportsOrder,K as default};
