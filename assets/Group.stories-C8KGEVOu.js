import{ah as F,r as C,am as O,at as p,an as m,ap as l,b as a,au as c,av as y,ar as _,F as h,aB as w,B as z}from"./iframe-Bg2LHfbk.js";import{b as B}from"./properties-BMq2UD_t.js";import{F as R}from"./FSTile-ho6pHa8E.js";import{F as u}from"./FSGroupTileUI-Bvq3qrp6.js";import{F as L}from"./FSCol-B-fQlsqm.js";import{_ as f}from"./FSText-BrIEZV9y.js";import{F as J}from"./FSLoadTile-DbwpfdHi.js";import{_ as P}from"./FSRow-BXcZH9Yg.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-BnBuM8J3.js";import"./FSRouterLink-K3jD-Apa.js";import"./useColors-D9zcCcLj.js";import"./css-FmQSOGkq.js";import"./useBreakpoints-BxP3qh29.js";import"./VProgressCircular-CX-ksFPS.js";import"./color-DBZ401Qc.js";import"./intersectionObserver-CfzksODW.js";import"./size-BcjBLUuf.js";import"./FSCheckbox-CuBZTVlv.js";import"./FSIcon-DgVXcX6T.js";import"./VIcon-Cyg6lLFJ.js";import"./FSSpan-CHn65PXH.js";import"./useSlots-BY5ciB7c.js";import"./useTextFonts-s_LcCzLB.js";import"./useRules-CuMqfMco.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-Dr6xaTJw.js";import"./VSelectionControl-D-0TZaGQ.js";import"./density-DbeSM5FU.js";import"./index-CDQf8tef.js";import"./VLabel-Bf3QwykE.js";import"./VInput-Aamkoi3v.js";import"./index-BL6Fe43C.js";import"./transition-C5t6RN5C.js";import"./FSEntityCountBadge-8HOsRcIl.js";import"./FSColor-BqaC5ANw.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-C69xKIId.js";import"./FSIconCard-D5YwFRKK.js";import"./FSImage-9zukxFkU.js";import"./FSImageUI-PZV8llbU.js";import"./FSLoader-BsUUol5X.js";import"./elevation-xB319f6L.js";import"./VImg-B8O2Rfkt.js";import"./rounded-uxzZ7CDI.js";import"./index-CeMmhNdC.js";import"./useImages-BocUr17x.js";import"./composableFactory-CO8lbYrC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BMTakxF3.js";const U=F({name:"GroupDefault",setup(){return{modelValue:C(!1)}}});function j(r,s,o,$,x,V){return p(),m(L,null,{default:l(()=>[a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.card","Card :")),1)]),_:1}),a(u,{modelValue:r.modelValue,"onUpdate:modelValue":s[0]||(s[0]=e=>r.modelValue=e),label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["modelValue","label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"]),a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.loading","Loading :")),1)]),_:1}),a(J,{label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"])]),_:1})}const E=O(U,[["render",j]]),M=`<template>
  <FSCol>
    <FSText>
      {{ $tr("ui.examples.card", "Card :") }}
    </FSText>
    <FSGroupTileUI
      v-model="modelValue"
      :label="$tr('ui.examples.dynasties-dystopia', 'Dynasties & Dystopia')"
      code="Denzel Curry featuring Gizzle and Bren Joy"
      icon="mdi-group"
      :recursiveGroupsIds="Array.from(Array(50).keys()).map((i) => i.toString())"
      :recursiveDeviceOrganisationsIds="Array.from(Array(100).keys()).map((i) => i.toString())"
    />
    <FSText>
      {{ $tr("ui.examples.loading", "Loading :") }}
    </FSText>
    <FSLoadTile
      :label="$tr('ui.examples.dynasties-dystopia', 'Dynasties & Dystopia')"
      code="Denzel Curry featuring Gizzle and Bren Joy"
      icon="mdi-group"
      :recursiveGroupsIds="Array.from(Array(50).keys()).map((i) => i.toString())"
      :recursiveDeviceOrganisationsIds="Array.from(Array(100).keys()).map((i) => i.toString())"
    />
  </FSCol>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "GroupDefault",
  setup() {
    const modelValue = ref(false);

    return {
      modelValue
    };
  }
});
<\/script>
`,N=F({name:"GroupImageless",setup(){const r=[{id:"1",label:"Can't hold us",code:"Macklemore & Ryan Lewis",recursiveGroupsIds:[],recursiveDeviceOrganisationsIds:[]},{id:"2",label:"Paint the town red",code:"Doja Cat",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(8).keys()).map(o=>o.toString())},{id:"3",label:"Who's ready for tomorrow",code:"Rat Boy",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(16).keys()).map(o=>o.toString())},{id:"4",label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",recursiveGroupsIds:Array.from(Array(100).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(o=>o.toString())}];return{selected:C([!1,!1]),values:r}}});function W(r,s,o,$,x,V){return p(),m(P,{gap:"10px",width:"100vw"},{default:l(()=>[(p(!0),_(h,null,w(r.values,(e,d)=>(p(),m(u,{key:d,label:e.label,code:e.code,recursiveGroupsIds:e.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.recursiveDeviceOrganisationsIds,modelValue:r.selected[d],"onUpdate:modelValue":T=>r.selected[d]=T},null,8,["label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const q=O(N,[["render",W]]),H=`<template>
  <FSRow
    gap="10px"
    width="100vw"
  >
    <FSGroupTileUI
      v-for="(group, index) in values"
      :key="index"
      :label="group.label"
      :code="group.code"
      :recursiveGroupsIds="group.recursiveGroupsIds"
      :recursiveDeviceOrganisationsIds="group.recursiveDeviceOrganisationsIds"
      v-model="selected[index]"
    />
  </FSRow>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "GroupImageless",
  setup() {
    const values = [{
      id: "1",
      label: "Can't hold us",
      code: "Macklemore & Ryan Lewis",
      recursiveGroupsIds: [],
      recursiveDeviceOrganisationsIds: []
    }, {
      id: "2",
      label: "Paint the town red",
      code: "Doja Cat",
      recursiveGroupsIds: Array.from(Array(4).keys()).map((i) => i.toString()),
      recursiveDeviceOrganisationsIds: Array.from(Array(8).keys()).map((i) => i.toString()),
    }, {
      id: "3",
      label: "Who's ready for tomorrow",
      code: "Rat Boy",
      recursiveGroupsIds: Array.from(Array(4).keys()).map((i) => i.toString()),
      recursiveDeviceOrganisationsIds: Array.from(Array(16).keys()).map((i) => i.toString()),
    }, {
      id: "4",
      label: "Dynasties & Dystopia",
      code: "Denzel Curry featuring Gizzle and Bren Joy",
      recursiveGroupsIds: Array.from(Array(100).keys()).map((i) => i.toString()),
      recursiveDeviceOrganisationsIds: Array.from(Array(100).keys()).map((i) => i.toString()),
    }];
    const selected = ref([
      false,
      false
    ]);

    return {
      selected,
      values
    };
  }
});
<\/script>
`,Ne={title:"Shared/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{...B([R],u)}},n={args:{label:"Group",code:"GRP-001",icon:"mdi-folder-outline"}},i={render:()=>z(E),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},t={render:()=>z(q),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},We=["Playground","Default","Imageless"];var g,v,I;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    label: "Group",
    code: "GRP-001",
    icon: "mdi-folder-outline"
  }
}`,...(I=(v=n.parameters)==null?void 0:v.docs)==null?void 0:I.source}}};var D,S,G;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => h(GroupDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupDefaultSource } } }
}`,...(G=(S=i.parameters)==null?void 0:S.docs)==null?void 0:G.source}}};var A,b,k;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => h(GroupImageless),
  parameters: { controls: { disable: true }, docs: { source: { code: GroupImagelessSource } } }
}`,...(k=(b=t.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};export{i as Default,t as Imageless,n as Playground,We as __namedExportsOrder,Ne as default};
