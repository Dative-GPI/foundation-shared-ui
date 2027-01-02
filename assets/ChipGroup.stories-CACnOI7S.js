import{ap as g,aw as d,aD as h,ax as x,az as n,b as e,aE as r,aF as o,B as f}from"./iframe-DE0PSNpF.js";import{F as i}from"./FSChipGroup-DAJU5Jbo.js";import{F as S}from"./FSCol-SFln5q6S.js";import{_ as a}from"./FSText-BHJjQfdE.js";import{_ as m}from"./FSDivider-_22DEC3e.js";import{F as U}from"./FSSubgroupingChip-BFhak2dI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSSpan-Dc3tA2yx.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSIcon-D691SAmY.js";import"./useColors-Fl1lmcuN.js";import"./css-Vx_gdQ6_.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./FSChip-KV5fKH1L.js";import"./FSMenu-CVtC-E_d.js";import"./VMenu-BeNx_Y0H.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";const E=g({name:"ChipGroupSlide"});function M(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.slide","Slide")),1)]),_:1}),e(i,{items:["Primary","Success","Warning","Error","Light","Dark"],variant:"slide"})]),_:1})}const R=d(E,[["render",M]]),y=`<template>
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
`,A=g({name:"ChipGroupWrap"});function N(t,C,b,F,_,I){return h(),x(S,{gap:"10px",width:"400px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.wrap","Wrap")),1)]),_:1}),e(i,{items:["Primary","Success","Warning","Error","Light","Dark"]})]),_:1})}const V=d(A,[["render",N]]),z=`<template>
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
`,O=g({name:"ChipGroupMenu"});function j(t,C,b,F,_,I){return h(),x(S,{gap:"20px"},{default:n(()=>[e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-1","With labels (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-single-maxitems-1","With labels (single, maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment"],maxItems:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-labels-maxitems-2","With labels (maxItems=2)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"],maxItems:2}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.with-slot-item-chip-maxitems-1","With slot item.chip (maxItems=1)")),1)]),_:1}),e(i,{variant:"menu",items:[{groupingIcon:"mdi-flash",groupingLabel:"Usage énergétique",groupingColor:"#FF9800",icon:"mdi-office-building",label:"Bâtiment"},{groupingIcon:"mdi-office-building",groupingLabel:"Bâtiment",groupingColor:"#2196F3",icon:"mdi-flash",label:"Usage énergétique"},{groupingIcon:"mdi-snowflake",groupingLabel:"Station de ski",groupingColor:"#4CAF50",icon:"mdi-gondola",label:"Remontées mécaniques"},{groupingIcon:"mdi-car",groupingLabel:"Transport",groupingColor:"#9C27B0",icon:"mdi-parking",label:"Parking"}],maxItems:1},{"item.chip":n(({item:p})=>[e(U,{groupingLabel:p.groupingLabel,groupingIcon:p.groupingIcon,groupingColor:p.groupingColor,label:p.label,icon:p.icon},null,8,["groupingLabel","groupingIcon","groupingColor","label","icon"])]),_:1}),e(m),e(a,{font:"text-h3"},{default:n(()=>[r(o(t.$tr("ui.examples.without-maxitems-all-visible","Without maxItems (all visible)")),1)]),_:1}),e(i,{variant:"menu",items:["Bâtiment","Usage énergétique","Remontées mécaniques","Parking"]})]),_:1})}const H=d(O,[["render",j]]),J=`<template>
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
`,Re={title:"Shared/Components/ChipGroup",component:i,tags:["autodocs"]},s={args:{items:["Primary","Success","Warning","Error"]}},u={render:()=>f(R),parameters:{controls:{disable:!0},docs:{source:{code:y}}}},l={render:()=>f(V),parameters:{controls:{disable:!0},docs:{source:{code:z}}}},c={render:()=>f(H),parameters:{controls:{disable:!0},docs:{source:{code:J}}}},ye=["Default","Slide","Wrap","Menu"];var $,G,W;s.parameters={...s.parameters,docs:{...($=s.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    items: ["Primary", "Success", "Warning", "Error"]
  }
}`,...(W=(G=s.parameters)==null?void 0:G.docs)==null?void 0:W.source}}};var v,k,w;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => h(ChipGroupSlide),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupSlideSource } } }
}`,...(w=(k=u.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var q,T,B;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => h(ChipGroupWrap),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupWrapSource } } }
}`,...(B=(T=l.parameters)==null?void 0:T.docs)==null?void 0:B.source}}};var L,P,D;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => h(ChipGroupMenu),
  parameters: { controls: { disable: true }, docs: { source: { code: ChipGroupMenuSource } } }
}`,...(D=(P=c.parameters)==null?void 0:P.docs)==null?void 0:D.source}}};export{s as Default,c as Menu,u as Slide,l as Wrap,ye as __namedExportsOrder,Re as default};
