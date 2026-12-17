import{af as g,ak as d,ar as h,al as x,an as n,b as e,as as i,at as o,B as f}from"./iframe-B2tmmtrZ.js";import{F as r}from"./FSChipGroup-DZd0uxf8.js";import{F as S}from"./FSCol-BZAyVGY5.js";import{_ as a}from"./FSText-CKBDuNBO.js";import{_ as s}from"./FSDivider-N1Ycm3Ts.js";import{F as U}from"./FSSubgroupingChip-Ck-bFuKC.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSSpan-TFmrMckI.js";import"./useBreakpoints-BgKkZEs2.js";import"./useSlots-DjUAJY28.js";import"./FSIcon-NesiT0Qb.js";import"./useColors-CjOonG2V.js";import"./css-CxUcJr3i.js";import"./VIcon-CL07pHB2.js";import"./color-e2DXD-Yc.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./FSRow-D6vQm9fv.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSWrapGroup-C2X7-Gdq.js";import"./FSChip-HnLA-NAP.js";import"./FSMenu-BXwq5aTE.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CpaOwXbK.js";import"./VOverlay-DYOTNFiG.js";import"./easing-DY7PVvcf.js";import"./anchor-Bog-mXrk.js";import"./lazy-D97vqFh2.js";import"./router-C8Wtp_U4.js";import"./scopeId-DYV3gx-_.js";import"./transition-DaW3Ir8g.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CKqoqeWT.js";import"./VDefaultsProvider-BhzperQm.js";const M=g({name:"ChipGroupSlide"});function R(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.slide","Slide")),1)]),_:1}),e(r,{items:["Primary","Success","Warning","Error","Light","Dark"],variant:"slide"})]),_:1})}const y=d(M,[["render",R]]),E=`<template>
  <FSCol
    gap="10px"
    width="400px"
  >
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.slide", "Slide") }}
    </FSText>
    <FSChipGroup
      :items="['Primary', 'Success', 'Warning', 'Error', 'Light', 'Dark']"
      variant="slide"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ChipGroupSlide"
});
<\/script>
`,A=g({name:"ChipGroupWrap"});function N(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.wrap","Wrap")),1)]),_:1}),e(r,{items:["Primary","Success","Warning","Error","Light","Dark"]})]),_:1})}const V=d(A,[["render",N]]),O=`<template>
  <FSCol
    gap="10px"
    width="400px"
  >
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.wrap", "Wrap") }}
    </FSText>
    <FSChipGroup
      :items="['Primary', 'Success', 'Warning', 'Error', 'Light', 'Dark']"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ChipGroupWrap"
});
<\/script>
`,j=g({name:"ChipGroupMenu"});function z(t,C,b,F,_,I){return h(),x(S,{gap:"20px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.with-labels-maxitems-1","With labels (maxItems=1)")),1)]),_:1}),e(r,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.with-labels-single-maxitems-1","With labels (single, maxItems=1)")),1)]),_:1}),e(r,{variant:"menu",items:["Bâtiment"],maxItems:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.with-labels-maxitems-2","With labels (maxItems=2)")),1)]),_:1}),e(r,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:2}),e(s),e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.with-slot-item-chip-maxitems-1","With slot item.chip (maxItems=1)")),1)]),_:1}),e(r,{variant:"menu",items:[{groupingIcon:"mdi-flash",groupingLabel:"Usage énergétique",groupingColor:"#FF9800",icon:"mdi-office-building",label:"Bâtiment"},{groupingIcon:"mdi-office-building",groupingLabel:"Bâtiment",groupingColor:"#2196F3",icon:"mdi-flash",label:"Usage énergétique"},{groupingIcon:"mdi-snowflake",groupingLabel:"Station de ski",groupingColor:"#4CAF50",icon:"mdi-gondola",label:"Remontées mécaniques"},{groupingIcon:"mdi-car",groupingLabel:"Transport",groupingColor:"#9C27B0",icon:"mdi-parking",label:"Parking"}],maxItems:1},{"item.chip":n(({item:p})=>[e(U,{groupingLabel:p.groupingLabel,groupingIcon:p.groupingIcon,groupingColor:p.groupingColor,label:p.label,icon:p.icon},null,8,["groupingLabel","groupingIcon","groupingColor","label","icon"])]),_:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.without-maxitems-all-visible","Without maxItems (all visible)")),1)]),_:1}),e(r,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"]})]),_:1})}const H=d(j,[["render",z]]),J=`<template>
  <FSCol
    gap="20px"
  >
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.with-labels-maxitems-1", "With labels (maxItems=1)") }}
    </FSText>
    <FSChipGroup
      variant="menu"
      :items="['Bâtiment', 'Usage énergétique', 'Remontées mécaniques', 'Parking']"
      :maxItems="1"
    />
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.with-labels-single-maxitems-1", "With labels (single, maxItems=1)") }}
    </FSText>
    <FSChipGroup
      variant="menu"
      :items="['Bâtiment']"
      :maxItems="1"
    />
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.with-labels-maxitems-2", "With labels (maxItems=2)") }}
    </FSText>
    <FSChipGroup
      variant="menu"
      :items="['Bâtiment', 'Usage énergétique', 'Remontées mécaniques', 'Parking']"
      :maxItems="2"
    />
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.with-slot-item-chip-maxitems-1", "With slot item.chip (maxItems=1)") }}
    </FSText>
    <FSChipGroup
      variant="menu"
      :items="[
        { groupingIcon: 'mdi-flash', groupingLabel: 'Usage énergétique', groupingColor: '#FF9800', icon: 'mdi-office-building', label: 'Bâtiment' },
        { groupingIcon: 'mdi-office-building', groupingLabel: 'Bâtiment', groupingColor: '#2196F3', icon: 'mdi-flash', label: 'Usage énergétique' },
        { groupingIcon: 'mdi-snowflake', groupingLabel: 'Station de ski', groupingColor: '#4CAF50', icon: 'mdi-gondola', label: 'Remontées mécaniques' },
        { groupingIcon: 'mdi-car', groupingLabel: 'Transport', groupingColor: '#9C27B0', icon: 'mdi-parking', label: 'Parking' }
      ]"
      :maxItems="1"
    >
      <template
        #item.chip="{ item }"
      >
        <FSSubgroupingChip
          :groupingLabel="item.groupingLabel"
          :groupingIcon="item.groupingIcon"
          :groupingColor="item.groupingColor"
          :label="item.label"
          :icon="item.icon"
        />
      </template>
    </FSChipGroup>
    <FSDivider />
    <FSText
      font="text-h3"
    >
      {{ $tr("ui.examples.without-maxitems-all-visible", "Without maxItems (all visible)") }}
    </FSText>
    <FSChipGroup
      variant="menu"
      :items="['Bâtiment', 'Usage énergétique', 'Remontées mécaniques', 'Parking']"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ChipGroupMenu"
});
<\/script>
`,ye={title:"Shared/Components/ChipGroup",component:r,tags:["autodocs"]},m={args:{items:["Primary","Success","Warning","Error"]}},u={render:()=>f(y),parameters:{controls:{disable:!0},docs:{source:{code:E}}}},l={render:()=>f(V),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},c={render:()=>f(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},Ee=["Default","Slide","Wrap","Menu"];var $,G,W;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    items: ["Primary", "Success", "Warning", "Error"]
  }
}`,...(W=(G=m.parameters)==null?void 0:G.docs)==null?void 0:W.source}}};var v,k,w;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ChipGroupSlide),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupSlideSource } } }
}`,...(w=(k=u.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var q,T,B;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => h(ChipGroupWrap),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupWrapSource } } }
}`,...(B=(T=l.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var L,P,D;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(ChipGroupMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupMenuSource } } }
}`,...(D=(P=c.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};export{m as Default,c as Menu,u as Slide,l as Wrap,Ee as __namedExportsOrder,ye as default};
