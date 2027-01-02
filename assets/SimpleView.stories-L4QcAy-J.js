import{ai as D,an as V,au as a,ao as v,aq as r,b as e,as as s,F as l,aC as u,B as x}from"./iframe-BNPwdpDM.js";import{F as p}from"./FSSimpleView-C1B-xAQo.js";import{_ as f,a as g}from"./FSButtonRemove-CyGTNReR.js";import{F as m}from"./FSLoader-96bOnEed.js";import{F as i}from"./FSCol-XFdQJ_Q2.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseView-CdQK9QRp.js";import"./FSRow-C7DTK866.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./FSText-DeWK1YgR.js";import"./useColors-E_Q6oA-h.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSBreadcrumbs-BSvhiCRr.js";import"./FSSpan-BkweY3rZ.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./color-B_cOBvLL.js";import"./size-CCpC8Yt6.js";import"./router-CT941tmh.js";import"./density-DodmD8N_.js";import"./rounded-BrsMGifT.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSImage-DW05nNj5.js";import"./FSImageUI-C08dBthv.js";import"./useEagerImages-B3jaR1SU.js";import"./VImg-Bfop3LBs.js";import"./transition-cS2hT4Jz.js";import"./index-Bj9wjnnV.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";import"./FSIconCard-BamSlWHW.js";import"./elevation-BRAlpqDz.js";const B=D({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function R(t,y,L,A,I,M){return a(),v(p,{title:t.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:t.breadcrumbs},{toolbar:r(()=>[e(f),e(g)]),default:r(()=>[e(i,{gap:"32px"},{default:r(()=>[(a(),s(l,null,u(5,w=>e(i,{key:w,gap:"16px"},{default:r(()=>[e(m,{variant:"text-h3"}),e(i,null,{default:r(()=>[(a(),s(l,null,u(4,_=>e(m,{key:_,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const h=V(B,[["render",R]]),k=`<template>
  <FSSimpleView
    :title="$tr('ui.examples.mizar-cdc', 'MIZAR CDC')"
    :breadcrumbs="breadcrumbs"
  >
    <template
      #toolbar
    >
      <FSButtonEdit />
      <FSButtonRemove />
    </template>
    <FSCol
      gap="32px"
    >
      <template
        v-for="n in 5"
        :key="n"
      >
        <FSCol
          gap="16px"
        >
          <FSLoader
            variant="text-h3"
          />
          <FSCol>
            <FSLoader
              v-for="j in 4"
              :key="j"
              variant="text-body"
            />
          </FSCol>
        </FSCol>
      </template>
    </FSCol>
  </FSSimpleView>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "SimpleViewDefault",
  setup() {
    const breadcrumbs = [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ];

    return {
      breadcrumbs
    };
  }
});
<\/script>
`,ye={title:"Shared/Components/views/SimpleView",component:p,tags:["autodocs"],argTypes:{}},o={render:()=>x(h),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},n={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:p,FSButtonEdit:f,FSButtonRemove:g,FSLoader:m,FSCol:i},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},Le=["Default","Classic"];var c,d,S;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => h(SimpleViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleViewDefaultSource } } }
}`,...(S=(d=o.parameters)==null?void 0:d.docs)==null?void 0:S.source}}};var b,F,C;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    title: "MIZAR CDC",
    breadcrumbs: [
      { title: "Lorem", to: "/" },
      { title: "MIZAR CDC", disabled: true }
    ],
  },
  render: (args) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(args),
    setup() { 
      return { args };
    },
    template: \`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    \`
  })
}`,...(C=(F=n.parameters)==null?void 0:F.docs)==null?void 0:C.source}}};export{n as Classic,o as Default,Le as __namedExportsOrder,ye as default};
