import{ag as g,ah as d,ao as h,ai as x,ak as n,b as e,ap as r,aq as o,B as f}from"./iframe-DoguCnDT.js";import{F as i}from"./FSChipGroup-Dv25swbf.js";import{F as S}from"./FSCol-DuOouvE0.js";import{_ as a}from"./FSText-D9OKyW96.js";import{_ as s}from"./FSDivider-rgGCq4yW.js";import{F as U}from"./FSSubgroupingChip-CR6HACjR.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-CC8SFHpE.js";import"./FSButtonNextIcon-D5U02zDi.js";import"./FSButton-mHowgoy2.js";import"./FSRouterLink-T9G6uijv.js";import"./FSSpan-BeejNnHE.js";import"./useBreakpoints-COo5Tgpo.js";import"./useSlots-ByY0l9lo.js";import"./FSIcon-nyFs8vn8.js";import"./useColors-Nn-Ebeul.js";import"./css-BaKaIkvX.js";import"./VIcon-CPT8_Anq.js";import"./color-lOOmyu8T.js";import"./size-DSbP_aIf.js";import"./FSCard-rCJyisEe.js";import"./FSRow-Co8OG1sE.js";import"./VProgressCircular-DCqkCBcB.js";import"./intersectionObserver-Cakl-7bM.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BUaxQa5H.js";import"./index-cQ2iVleI.js";import"./group-Cc6IgI2Q.js";import"./VSlideGroupItem-BECq_IMH.js";import"./FSWrapGroup-DkcWTcv6.js";import"./FSChip-BlV3PeKC.js";import"./FSMenu-B0GV84Kn.js";import"./VMenu-WYNra0jb.js";import"./VOverlay-r0xMgYf7.js";import"./easing-DY7PVvcf.js";import"./anchor-BME67w2n.js";import"./lazy-BC_l1Rht.js";import"./router-sl8v3z6p.js";import"./scopeId-CfjlAM0l.js";import"./transition-C0LXpayv.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CrJtEv6t.js";import"./VDefaultsProvider-XV_67NoA.js";const M=g({name:"ChipGroupSlide"});function R(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.slide","Slide")),1)]),_:1}),e(i,{items:["Primary","Success","Warning","Error","Light","Dark"],variant:"slide"})]),_:1})}const y=d(M,[["render",R]]),E=`<template>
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
`,j=g({name:"ChipGroupMenu"});function z(t,C,b,F,_,I){return h(),x(S,{gap:"20px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-1","With labels (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-single-maxitems-1","With labels (single, maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment"],maxItems:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-2","With labels (maxItems=2)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:2}),e(s),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-slot-item-chip-maxitems-1","With slot item.chip (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:[{groupingIcon:"mdi-flash",groupingLabel:"Usage énergétique",groupingColor:"#FF9800",icon:"mdi-office-building",label:"Bâtiment"},{groupingIcon:"mdi-office-building",groupingLabel:"Bâtiment",groupingColor:"#2196F3",icon:"mdi-flash",label:"Usage énergétique"},{groupingIcon:"mdi-snowflake",groupingLabel:"Station de ski",groupingColor:"#4CAF50",icon:"mdi-gondola",label:"Remontées mécaniques"},{groupingIcon:"mdi-car",groupingLabel:"Transport",groupingColor:"#9C27B0",icon:"mdi-parking",label:"Parking"}],maxItems:1},{"item.chip":n(({item:p})=>[e(U,{groupingLabel:p.groupingLabel,groupingIcon:p.groupingIcon,groupingColor:p.groupingColor,label:p.label,icon:p.icon},null,8,["groupingLabel","groupingIcon","groupingColor","label","icon"])]),_:1}),e(s),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.without-maxitems-all-visible","Without maxItems (all visible)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"]})]),_:1})}const H=d(j,[["render",z]]),J=`<template>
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
`,Re={title:"Shared/Components/ChipGroup",component:i,tags:["autodocs"]},m={args:{items:["Primary","Success","Warning","Error"]}},u={render:()=>f(y),parameters:{controls:{disable:!0},docs:{source:{code:E}}}},l={render:()=>f(V),parameters:{controls:{disable:!0},docs:{source:{code:O}}}},c={render:()=>f(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},ye=["Default","Slide","Wrap","Menu"];var $,G,W;m.parameters={...m.parameters,docs:{...($=m.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    items: ["Primary", "Success", "Warning", "Error"]
  }
}`,...(W=(G=m.parameters)==null?void 0:G.docs)==null?void 0:W.source}}};var v,k,q;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ChipGroupSlide),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupSlideSource } } }
}`,...(q=(k=u.parameters)==null?void 0:k.docs)==null?void 0:q.source}}};var w,T,B;l.parameters={...l.parameters,docs:{...(w=l.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => h(ChipGroupWrap),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupWrapSource } } }
}`,...(B=(T=l.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var L,P,D;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(ChipGroupMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupMenuSource } } }
}`,...(D=(P=c.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};export{m as Default,c as Menu,u as Slide,l as Wrap,ye as __namedExportsOrder,Re as default};
