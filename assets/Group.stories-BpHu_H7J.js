import{ag as F,r as C,al as O,as as p,am as m,ao as l,b as a,at as c,au as y,aq as _,F as w,aA as h,B as z}from"./iframe-B4pK-IKK.js";import{b as B}from"./properties-BMq2UD_t.js";import{F as R}from"./FSTile-BbRakAhB.js";import{F as u}from"./FSGroupTileUI-s4YflbkJ.js";import{F as L}from"./FSCol-BoTXoxNu.js";import{_ as g}from"./FSText-BKQzWpfn.js";import{F as J}from"./FSLoadTile-B--fWg7w.js";import{_ as P}from"./FSRow-DNH4slfy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Drjh_a42.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./FSCheckbox-CmqEcEG-.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./FSSpan-D__xtPXl.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./useRules-7d5QhEFm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./density-BAC7rnVs.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./VInput-ACMQU6yY.js";import"./index-nc_5LqLx.js";import"./transition-ioqhlhLR.js";import"./FSEntityCountBadge-U9DnDLZQ.js";import"./FSColor-CZzDo4nn.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-CxD_ex43.js";import"./FSIconCard-DN7J_ZV-.js";import"./FSImage-Cc9Zp9GQ.js";import"./FSImageUI-DFYXbpAC.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./VImg-DtLkQOZW.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./useImages-hdLVlWpQ.js";import"./composableFactory-D4rEFOey.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BSTltWay.js";const U=F({name:"GroupDefault",setup(){return{modelValue:C(!1)}}});function j(r,s,o,$,x,V){return p(),m(L,null,{default:l(()=>[a(g,null,{default:l(()=>[c(y(r.$tr("ui.examples.card","Card :")),1)]),_:1}),a(u,{modelValue:r.modelValue,"onUpdate:modelValue":s[0]||(s[0]=e=>r.modelValue=e),label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["modelValue","label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"]),a(g,null,{default:l(()=>[c(y(r.$tr("ui.examples.loading","Loading :")),1)]),_:1}),a(J,{label:r.$tr("ui.examples.dynasties-dystopia","Dynasties & Dystopia"),code:"Denzel Curry featuring Gizzle and Bren Joy",icon:"mdi-group",recursiveGroupsIds:Array.from(Array(50).keys()).map(e=>e.toString()),recursiveDeviceOrganisationsIds:Array.from(Array(100).keys()).map(e=>e.toString())},null,8,["label","recursiveGroupsIds","recursiveDeviceOrganisationsIds"])]),_:1})}const E=O(U,[["render",j]]),M=`<template>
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
`,Ne={title:"Shared/Components/Tiles/Group",component:u,tags:["autodocs"],argTypes:{...B([R],u)}},n={args:{label:"Group",code:"GRP-001",icon:"mdi-folder-outline"}},i={render:()=>z(E),parameters:{controls:{disable:!0},docs:{source:{code:M}}}},t={render:()=>z(q),parameters:{controls:{disable:!0},docs:{source:{code:H}}}},We=["Playground","Default","Imageless"];var f,v,I;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
