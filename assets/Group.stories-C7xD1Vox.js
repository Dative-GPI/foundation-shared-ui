import{aa as F,r as C,af as O,am as p,ag as m,ai as l,b as a,an as c,ao as y,ak as _,F as w,au as h,A as z}from"./iframe-DRYd8-rE.js";import{b as B}from"./properties-Qw-O9fbT.js";import{F as R}from"./FSTile-Oti3WcC9.js";import{F as u}from"./FSGroupTileUI-BY-m_GM7.js";import{F as L}from"./FSCol-DyMOPWAa.js";import{_ as f}from"./FSText-2XczAiWf.js";import{F as J}from"./FSLoadTile-CHm08gMF.js";import{_ as P}from"./FSRow-C30c82we.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-schC8JFg.js";import"./FSRouterLink-uYsjdOmH.js";import"./useColors-DLwV41R9.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./VProgressCircular-CzDIcpQs.js";import"./color-CwN6KGm-.js";import"./intersectionObserver-tlzbhX34.js";import"./size-CUGKKYUk.js";import"./FSCheckbox-6VPDEYJ1.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./FSSpan-Dih4vwh9.js";import"./useSlots-C-JOfHb7.js";import"./useRules-DrjSgQ7q.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-C7jA5Svl.js";import"./VSelectionControl-BcwJhtUB.js";import"./density--IXOrkWl.js";import"./index-DqUDtr7i.js";import"./VLabel-DHBCZRLN.js";import"./VInput-BfctrBtS.js";import"./index-ClOxyLka.js";import"./transition-BDc_bc7I.js";import"./FSEntityCountBadge-D-dKCimC.js";import"./FSColor-TSgFx-IF.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-DuGhyIdA.js";import"./FSIconCard-C92Xl6Za.js";import"./FSImage-ah8YN91y.js";import"./FSImageUI-LAbG3T9w.js";import"./FSLoader-X4jPupJm.js";import"./elevation-qSDz8bRc.js";import"./VImg-CEcwWO9q.js";import"./rounded-D4gONot-.js";import"./index-DVw7Hg4U.js";import"./useImages-C9JJjZF8.js";import"./composableFactory-CVGfH07_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-362INcrS.js";const U=F({name:"GroupDefault",setup(){return{modelValue:C(!1)}}});function j(r,s,o,$,x,V){return p(),m(L,null,{default:l(()=>[a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.card","Card :")),1)]),_:1}),a(u,{modelValue:r.modelValue,"onUpdate:modelValue":s[0]||(s[0]=e=>r.modelValue=e),label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["modelValue","label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"]),a(f,null,{default:l(()=>[c(y(r.$tr("ui.examples.loading","Loading :")),1)]),_:1}),a(J,{label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"])]),_:1})}const E=O(U,[["render",j]]),M=`<template>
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
`,N=F({name:"GroupImageless",setup(){const r=[{id:"1",label:"Can't hold us",code:"Macklemore & Ryan Lewis",recursiveGroupsIds:[],recursiveDeviceOrganisationsIds:[]},{id:"2",label:"Paint the town red",code:"Doja Cat",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(8).keys()).map(o=>o.toString())},{id:"3",label:"Who's ready for tomorrow",code:"Rat Boy",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(16).keys()).map(o=>o.toString())},{id:"4",label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",recursiveGroupsIds:Array.from(Array(100).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(o=>o.toString())}];return{selected:C([!1,!1]),values:r}}});function W(r,s,o,$,x,V){return p(),m(P,{gap:"10px",width:"100vw"},{default:l(()=>[(p(!0),_(w,null,h(r.values,(e,d)=>(p(),m(u,{key:d,label:e.label,code:e.code,recursiveGroupsIds:e.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.recursiveDeviceOrganisationsIds,modelValue:r.selected[d],"onUpdate:modelValue":T=>r.selected[d]=T},null,8,["label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const q=O(N,[["render",W]]),H=`<template>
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
`,Me={title:"Shared/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{...B([R],u)}},n={args:{label:"Group",code:"GRP-001",icon:"mdi-folder-outline"}},i={render:()=>z(E),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},t={render:()=>z(q),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},Ne=["Playground","Default","Imageless"];var g,v,I;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(k=(b=t.parameters)==null?void 0:b.docs)==null?void 0:k.source}}};export{i as Default,t as Imageless,n as Playground,Ne as __namedExportsOrder,Me as default};
