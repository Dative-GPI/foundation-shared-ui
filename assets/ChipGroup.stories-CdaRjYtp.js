import{aa as g,af as d,am as h,ag as x,ai as n,b as e,an as r,ao as o,A as f}from"./iframe-ppFgzJ8E.js";import{F as i}from"./FSChipGroup-E2hT4s18.js";import{F as S}from"./FSCol-DCWHRCug.js";import{_ as a}from"./FSText-DkBOd410.js";import{_ as m}from"./FSDivider-SRm3QyQ-.js";import{F as U}from"./FSSubgroupingChip-WL6W5unF.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./FSButton-1w0FEPc7.js";import"./FSRouterLink-BtdQPii8.js";import"./FSSpan-625qdm_i.js";import"./useBreakpoints-B_r3QWd7.js";import"./useSlots-BTEAcmOX.js";import"./FSIcon-DepzVkr4.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./FSCard-Dl9topPq.js";import"./FSRow-Bpg41V8x.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-EuKzLccE.js";import"./index-Dn5VVAVP.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSWrapGroup-CPUKj4eU.js";import"./FSChip-CunLXUcN.js";import"./FSMenu-q2KFdqrn.js";import"./VMenu-DQXN8VRn.js";import"./VOverlay-BhoTeQWk.js";import"./easing-DY7PVvcf.js";import"./anchor-sqiP4xta.js";import"./lazy-pdCrHzM5.js";import"./router-Dz17XxTY.js";import"./scopeId-DY9F8mgM.js";import"./transition-D2-Y7a0H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DWWGX-4Y.js";import"./VDefaultsProvider-CXuLbqar.js";const M=g({name:"ChipGroupSlide"});function R(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.slide","Slide")),1)]),_:1}),e(i,{items:["Primary","Success","Warning","Error","Light","Dark"],variant:"slide"})]),_:1})}const y=d(M,[["render",R]]),E=`<template>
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
`,A=g({name:"ChipGroupWrap"});function N(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.wrap","Wrap")),1)]),_:1}),e(i,{items:["Primary","Success","Warning","Error","Light","Dark"]})]),_:1})}const V=d(A,[["render",N]]),O=`<template>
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
`,j=g({name:"ChipGroupMenu"});function z(t,C,b,F,_,I){return h(),x(S,{gap:"20px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-1","With labels (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-single-maxitems-1","With labels (single, maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment"],maxItems:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-2","With labels (maxItems=2)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:2}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-slot-item-chip-maxitems-1","With slot item.chip (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:[{groupingIcon:"mdi-flash",groupingLabel:"Usage énergétique",groupingColor:"#FF9800",icon:"mdi-office-building",label:"Bâtiment"},{groupingIcon:"mdi-office-building",groupingLabel:"Bâtiment",groupingColor:"#2196F3",icon:"mdi-flash",label:"Usage énergétique"},{groupingIcon:"mdi-snowflake",groupingLabel:"Station de ski",groupingColor:"#4CAF50",icon:"mdi-gondola",label:"Remontées mécaniques"},{groupingIcon:"mdi-car",groupingLabel:"Transport",groupingColor:"#9C27B0",icon:"mdi-parking",label:"Parking"}],maxItems:1},{"item.chip":n(({item:p})=>[e(U,{groupingLabel:p.groupingLabel,groupingIcon:p.groupingIcon,groupingColor:p.groupingColor,label:p.label,icon:p.icon},null,8,["groupingLabel","groupingIcon","groupingColor","label","icon"])]),_:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.without-maxitems-all-visible","Without maxItems (all visible)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"]})]),_:1})}const H=d(j,[["render",z]]),J=`<template>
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
`,Re={title:"Shared/Components/ChipGroup",component:i,tags:["autodocs"]},s={args:{items:["Primary","Success","Warning","Error"]}},u={render:()=>f(y),parameters:{controls:{disable:!0},docs:{source:{code:E}}}},l={render:()=>f(V),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},c={render:()=>f(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},ye=["Default","Slide","Wrap","Menu"];var $,G,W;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    items: ["Primary", "Success", "Warning", "Error"]
  }
}`,...(W=(G=s.parameters)==null?void 0:G.docs)==null?void 0:W.source}}};var v,k,w;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ChipGroupSlide),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupSlideSource } } }
}`,...(w=(k=u.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var q,T,L;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => h(ChipGroupWrap),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupWrapSource } } }
}`,...(L=(T=l.parameters)==null?void 0:T.docs)==null?void 0:L.source}}};var B,P,D;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => h(ChipGroupMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupMenuSource } } }
}`,...(D=(P=c.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};export{s as Default,c as Menu,u as Slide,l as Wrap,ye as __namedExportsOrder,Re as default};
