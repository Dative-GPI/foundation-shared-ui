import{af as v,ak as F,ar as P,al as _,an as e,b as s,as as i,at as m,B as g}from"./iframe-DroBzPkr.js";import{F as S}from"./FSGrid-CgXVoYMc.js";import{F as x}from"./FSCol-Dz7iMIFH.js";import{_ as l}from"./FSIcon-BgZN47n8.js";import{_ as G}from"./FSRow-BGc1z4Ma.js";import"./preload-helper-Dp1pzeXC.js";import"./FSText-vgHZ-RwU.js";import"./useColors-C-alLrGn.js";import"./useBreakpoints-CJdN3H02.js";import"./useSlots-DgjIzSMg.js";import"./css-CJa-9T-X.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";const V=v({name:"GridVariations",setup(){return{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"},{label:"Permission 4",code:"permission4",value:"4"},{label:"Permission 5",code:"permission5",value:"5"}]}}});function h(t,n,w,I,$,B){return P(),_(x,{gap:"10px"},{default:e(()=>[s(G,{gap:"10px",wrap:!1},{default:e(()=>[s(S,{items:t.items},{header:e(({item:a})=>[i(m(a.label),1)]),"item-end":e(({item:a})=>[i(m(a.value),1)]),"header.permission1":e(()=>[s(l,null,{default:e(()=>[...n[0]||(n[0]=[i(" mdi-check-circle ",-1)])]),_:1})]),"item-end.permission1":e(()=>[s(l,null,{default:e(()=>[...n[1]||(n[1]=[i(" mdi-check-circle ",-1)])]),_:1})]),_:1},8,["items"])]),_:1})]),_:1})}const k=F(V,[["render",h]]),C=`<template>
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
          #header.permission1
        >
          <FSIcon>
            mdi-check-circle
          </FSIcon>
        </template>
        <template
          #item-end.permission1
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
`,K={title:"Shared/Components/Lists/Grid",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"}]}},r={render:()=>g(k),parameters:{controls:{disable:!0},docs:{source:{code:C}}}},M=["Default","Variations"];var p,c,d;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    items: [
      { label: "Permission 1", code: "permission1", value: "1" },
      { label: "Permission 2", code: "permission2", value: "2" },
      { label: "Permission 3", code: "permission3", value: "3" }
    ]
  }
}`,...(d=(c=o.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var u,f,b;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => h(GridVariations),
  parameters: { controls: { disable: true }, docs: { source: { code: GridVariationsSource } } }
}`,...(b=(f=r.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};export{o as Default,r as Variations,M as __namedExportsOrder,K as default};
