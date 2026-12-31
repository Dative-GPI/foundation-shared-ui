import{ah as F,r as C,am as O,at as p,an as m,ap as l,b as a,au as c,av as y,ar as _,F as h,aB as w,B as z}from"./iframe-CBSP965r.js";import{b as B}from"./properties-BMq2UD_t.js";import{F as R}from"./FSTile-C_RqDG4y.js";import{F as u}from"./FSGroupTileUI-Bv1vkI_X.js";import{F as L}from"./FSCol-C6hAAl5_.js";import{_ as f}from"./FSText-al-eTlJz.js";import{F as J}from"./FSLoadTile-c9iSBQ4c.js";import{_ as P}from"./FSRow-BKKDkAVt.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./VProgressCircular-PvWtt3gy.js";import"./color-D1yWOD9O.js";import"./intersectionObserver-C9Rszfpe.js";import"./size-BueL-okc.js";import"./FSCheckbox-Bzy5CU0a.js";import"./FSIcon-BX4CHYfq.js";import"./VIcon-DdkXg_v-.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WYe6H9eF.js";import"./VSelectionControl-DPXMyEEO.js";import"./density-2fyjpbgA.js";import"./index-ALzfwDaQ.js";import"./VLabel-BOd7wQti.js";import"./VInput-BVzWMLQy.js";import"./index-DMtYqd5e.js";import"./transition-DHheypKH.js";import"./FSEntityCountBadge-CCYBbIS6.js";import"./FSColor-8npGa3Bn.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cnj0wTii.js";import"./FSIconCard-DZC9arR_.js";import"./FSImage-CA_8TNmy.js";import"./FSImageUI-DVr4Pfkc.js";import"./FSLoader-DZ4iOeM7.js";import"./elevation-DcLv3nwd.js";import"./VImg-CfkcXqpR.js";import"./rounded-CvjzUscB.js";import"./index-CtBmc7AS.js";import"./useImages-CCOz6VrS.js";import"./composableFactory-CZKaiH44.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C6obliMm.js";const U=F({name:"GroupDefault",setup(){return{modelValue:C(!1)}}});function j(r,s,o,$,x,V){return p(),m(L,null,{default:l(()=>[a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.card","Card :")),1)]),_:1}),a(u,{modelValue:r.modelValue,"onUpdate:modelValue":s[0]||(s[0]=e=>r.modelValue=e),label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["modelValue","label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"]),a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.loading","Loading :")),1)]),_:1}),a(J,{label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"])]),_:1})}const E=O(U,[["render",j]]),M=`<template>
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
