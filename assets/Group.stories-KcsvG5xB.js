import{ag as F,r as C,ah as O,ao as p,ai as m,ak as l,b as a,ap as c,aq as y,am as T,F as _,aw as h,B as z}from"./iframe-Bao-OUmR.js";import{b as B}from"./properties-Bh9z9y1n.js";import{F as R}from"./FSTile-Bs-S6vaV.js";import{F as u}from"./FSGroupTileUI-CCQpRji2.js";import{F as L}from"./FSCol-SbtrZ6o0.js";import{_ as g}from"./FSText-CukNoJWl.js";import{F as J}from"./FSLoadTile-NX9loI6P.js";import{_ as P}from"./FSRow-CuOoJEzT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-EzdnbMrk.js";import"./FSRouterLink-Dv5nvmjp.js";import"./useColors-Cp5QIfjM.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./VProgressCircular-Chfbgu5C.js";import"./color-DI0vkQ8V.js";import"./intersectionObserver-DGaMNDBi.js";import"./size-C7C4LaU-.js";import"./FSCheckbox-YC3wt3U4.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./FSSpan-CTB0u2bP.js";import"./useSlots-CUugBx_z.js";import"./useRules-Bb6RMKS4.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-CyhrJNa4.js";import"./VSelectionControl-In0ShSlr.js";import"./density-CN0LT2zM.js";import"./index-Cpy24sHI.js";import"./VLabel-zSl7MVbt.js";import"./VInput-Cw97jCaM.js";import"./index-DQ9etba8.js";import"./transition-Fuy7__FD.js";import"./FSEntityCountBadge-BxmGcMQq.js";import"./FSColor-BXYY0D4t.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BgueAbum.js";import"./FSIconCard-B74yEDuw.js";import"./FSImage-C8sEyzg1.js";import"./FSImageUI-CCv2n8Zi.js";import"./FSLoader-OcbnccS_.js";import"./elevation-Dkr9eXxt.js";import"./VImg-CQioRkJR.js";import"./rounded-Cd5QwxpS.js";import"./index-BZl4WbYa.js";import"./useImages-BR5LQWTB.js";import"./composableFactory-BWXr1naz.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DIFmPXc9.js";const U=F({name:"GroupDefault",setup(){return{modelValue:C(!1)}}});function j(r,s,o,$,x,V){return p(),m(L,null,{default:l(()=>[a(g,null,{default:l(()=>[c(y(r.$tr("ui.examples.card","Card :")),1)]),_:1}),a(u,{modelValue:r.modelValue,"onUpdate:modelValue":s[0]||(s[0]=e=>r.modelValue=e),label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["modelValue","label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"]),a(g,null,{default:l(()=>[c(y(r.$tr("ui.examples.loading","Loading :")),1)]),_:1}),a(J,{label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"])]),_:1})}const E=O(U,[["render",j]]),M=`<template>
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
`,N=F({name:"GroupImageless",setup(){const r=[{id:"1",label:"Can't hold us",code:"Macklemore & Ryan Lewis",recursiveGroupsIds:[],recursiveDeviceOrganisationsIds:[]},{id:"2",label:"Paint the town red",code:"Doja Cat",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(8).keys()).map(o=>o.toString())},{id:"3",label:"Who's ready for tomorrow",code:"Rat Boy",recursiveGroupsIds:Array.from(Array(4).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(16).keys()).map(o=>o.toString())},{id:"4",label:"Dynasties & Dystopia",code:"Denzel Curry featuring Gizzle and Bren Joy",recursiveGroupsIds:Array.from(Array(100).keys()).map(o=>o.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(o=>o.toString())}];return{selected:C([!1,!1]),values:r}}});function W(r,s,o,$,x,V){return p(),m(P,{gap:"10px",width:"100vw"},{default:l(()=>[(p(!0),T(_,null,h(r.values,(e,d)=>(p(),m(u,{key:d,label:e.label,code:e.code,recursiveGroupsIds:e.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.recursiveDeviceOrganisationsIds,modelValue:r.selected[d],"onUpdate:modelValue":w=>r.selected[d]=w},null,8,["label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","modelValue","onUpdate:modelValue"]))),128))]),_:1})}const q=O(N,[["render",W]]),H=`<template>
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
`,Me={title:"Shared/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{...B([R],u)}},n={args:{label:"Group",code:"GRP-001",icon:"mdi-folder-outline"}},i={render:()=>z(E),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},t={render:()=>z(q),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},Ne=["Playground","Default","Imageless"];var f,v,I;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
