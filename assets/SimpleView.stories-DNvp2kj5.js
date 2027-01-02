import{ah as g,am as w,an as V,ao as A,aB as m,m as L,at as i,ap as r,ay as I,az as M,aA as Z,b as t,ar as u,F as d,B as E}from"./iframe-DMYeYGUI.js";import{_ as v}from"./FSBaseView-CNbr50wK.js";import{_ as D,a as B}from"./FSButtonRemove-DRrxOOX0.js";import{F as s}from"./FSLoader-CQtu96Rq.js";import{F as p}from"./FSCol-BAoOJJGY.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C_o03QhH.js";import"./css-BLbJ5VdS.js";import"./useBreakpoints-BF_J-0dC.js";import"./FSText-DtkbyUf5.js";import"./useColors-DPZe6YlA.js";import"./useSlots-B3T6hWKP.js";import"./useTextFonts-Ct4rkgZa.js";import"./FSBreadcrumbs-CJ_nRFQC.js";import"./FSSpan-x0yq0j6-.js";import"./FSIcon-BOJAtHr8.js";import"./VIcon-BdErpwYE.js";import"./color-pvObJoDH.js";import"./size-CWiToH8d.js";import"./router-DbTamx6a.js";import"./density-bXHmPrqM.js";import"./rounded-BH-_3Qwa.js";import"./VDefaultsProvider-Cyb3hRku.js";import"./FSSlideGroup-DQMZPUqQ.js";import"./FSButtonNextIcon-DK23asq4.js";import"./FSButton-ByS4w4re.js";import"./FSRouterLink-BAtKjC-j.js";import"./FSCard-BT4pBvj7.js";import"./VProgressCircular-tUgnyFMv.js";import"./intersectionObserver-CPraYNp9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-trmmPi5N.js";import"./index-CpWU_abl.js";import"./group-wHAUaqiu.js";import"./VSlideGroupItem-GjbaJINH.js";import"./FSFadeOut-jxmk5c1m.js";import"./FSImage-BCu6y7t7.js";import"./FSImageUI-D3VA2eFa.js";import"./VImg-DJXOUpAT.js";import"./transition-DgG61vSp.js";import"./index-ChzSqQ1s.js";import"./useImages-B2OhKy2p.js";import"./composableFactory-B00h1xWb.js";import"./base-CmdGny12.js";import"./useAppAuthToken-D7DyZnWb.js";import"./FSIconCard-DdpP5Ymu.js";import"./elevation-yPmQR0yC.js";const j=g({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,$,h,R,x,y){return i(),V(v,L({variant:"default"},e.$attrs),A({_:2},[m(e.$slots,(c,o)=>({name:o,fn:r(k=>[I(e.$slots,o,M(Z(k)))])}))]),1040)}const l=w(j,[["render",z]]),O=g({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,$,h,R,x,y){return i(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t(B)]),default:r(()=>[t(p,{gap:"32px"},{default:r(()=>[(i(),u(d,null,m(5,c=>t(p,{key:c,gap:"16px"},{default:r(()=>[t(s,{variant:"text-h3"}),t(p,null,{default:r(()=>[(i(),u(d,null,m(4,o=>t(s,{key:o,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=w(O,[["render",P]]),T=`<template>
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
`,Ee={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},n={render:()=>E(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},a={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:D,FSButtonRemove:B,FSLoader:s,FSCol:p},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},je=["Default","Classic"];var S,b,F;n.parameters={...n.parameters,docs:{...(S=n.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(SimpleViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleViewDefaultSource } } }
}`,...(F=(b=n.parameters)==null?void 0:b.docs)==null?void 0:F.source}}};var f,C,_;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(_=(C=a.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};export{a as Classic,n as Default,je as __namedExportsOrder,Ee as default};
