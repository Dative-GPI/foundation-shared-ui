import{aa as v,af as F,am as P,ag as _,ai as e,b as s,an as o,ao as m,A as g}from"./iframe-m08o5kpZ.js";import{F as S}from"./FSGrid-B6jFjagl.js";import{F as x}from"./FSCol-DAjYLgeg.js";import{_ as l}from"./FSIcon--LO4mLZP.js";import{_ as G}from"./FSRow-B-YPupWd.js";import"./preload-helper-Dp1pzeXC.js";import"./FSText-CgOKhj6k.js";import"./useColors-VFE5FEy3.js";import"./useBreakpoints-DJoKUrd3.js";import"./useSlots-BVLtknpd.js";import"./css-BGmNJHgH.js";import"./VIcon-D6xuc32a.js";import"./color-0cJ2hAOZ.js";import"./size-BGGIitHm.js";const V=v({name:"GridVariations",setup(){return{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"},{label:"Permission 4",code:"permission4",value:"4"},{label:"Permission 5",code:"permission5",value:"5"}]}}});function h(t,i,w,I,$,D){return P(),_(x,{gap:"10px"},{default:e(()=>[s(G,{gap:"10px",wrap:!1},{default:e(()=>[s(S,{items:t.items},{header:e(({item:n})=>[o(m(n.label),1)]),"item-end":e(({item:n})=>[o(m(n.value),1)]),"header.permission1":e(({item:n})=>[s(l,null,{default:e(()=>[...i[0]||(i[0]=[o(" mdi-check-circle ",-1)])]),_:1})]),"item-end.permission1":e(({item:n})=>[s(l,null,{default:e(()=>[...i[1]||(i[1]=[o(" mdi-check-circle ",-1)])]),_:1})]),_:1},8,["items"])]),_:1})]),_:1})}const C=F(V,[["render",h]]),k=`<template>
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
`,K={title:"Shared/Components/Lists/Grid",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"}]}},a={render:()=>g(C),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},M=["Default","Variations"];var p,c,d;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
