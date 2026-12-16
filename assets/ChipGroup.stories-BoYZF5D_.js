import{af as g,ak as d,ar as h,al as x,an as n,b as e,as as i,at as o,B as f}from"./iframe-N_eZX91G.js";import{F as r}from"./FSChipGroup-Cyco8aZB.js";import{F as S}from"./FSCol-Bs5xjseE.js";import{_ as a}from"./FSText-BdWKA7sD.js";import{_ as s}from"./FSDivider-ByHA7SN3.js";import{F as U}from"./FSSubgroupingChip-GBSDli7Q.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-CFQZMCd2.js";import"./FSButtonNextIcon-Cd2xWu1C.js";import"./FSButton-Bwbj26pX.js";import"./FSRouterLink-DAiQaDKM.js";import"./FSSpan-CxZdmX1U.js";import"./useBreakpoints-YVsobryZ.js";import"./useSlots-BQMmUBEX.js";import"./FSIcon-CWXYB0Ys.js";import"./useColors-DCqw6_4O.js";import"./css-B6jVcL5O.js";import"./VIcon-D9X-vKoW.js";import"./color-CcxwSv-O.js";import"./size-t5A3ubR6.js";import"./FSCard-Ci3-P-3B.js";import"./FSRow-Cr7N7pe6.js";import"./VProgressCircular-CFEaSesD.js";import"./intersectionObserver-BiGmHNAq.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DKKjo6Gh.js";import"./index-D7R-gjYM.js";import"./group-DGuShm_D.js";import"./VSlideGroupItem-B6mUn909.js";import"./FSWrapGroup-CnXU9up9.js";import"./FSChip-CqkSIZi1.js";import"./FSMenu-C6z6gl4R.js";import"./vuetify-CTP8_15k.js";import"./VMenu-DH1VE8XG.js";import"./VOverlay-7lnC6GMd.js";import"./easing-DY7PVvcf.js";import"./anchor-D411j8ez.js";import"./lazy-EebY3Qgy.js";import"./router-CNMQSaeg.js";import"./scopeId-DwtMSXKN.js";import"./transition-CSCRBuTx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-QRyaR1iR.js";import"./VDefaultsProvider-C_bkVv5R.js";const M=g({name:"ChipGroupSlide"});function R(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[i(o(t.$tr("ui.examples.slide","Slide")),1)]),_:1}),e(r,{items:["Primary","Success","Warning","Error","Light","Dark"],variant:"slide"})]),_:1})}const y=d(M,[["render",R]]),E=`<template>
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
