import{ah as g,am as w,an as V,ao as A,aB as m,m as L,at as i,ap as r,ay as I,az as M,aA as Z,b as t,ar as u,F as d,B as E}from"./iframe-QyqT_2C4.js";import{_ as v}from"./FSBaseView-BRERA1EK.js";import{_ as D,a as B}from"./FSButtonRemove-bMHyXl4C.js";import{F as s}from"./FSLoader-DsjCr_XA.js";import{F as p}from"./FSCol-DMOCFiX8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-xJ-qW8-Z.js";import"./css-1aRicoCy.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSText-D3E8ajF9.js";import"./useColors-ZRmFGePm.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./FSBreadcrumbs-C-zmoTdd.js";import"./FSSpan-xQAFXdYG.js";import"./FSIcon-DWFB6_mQ.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./router-4a0_ZTME.js";import"./density-Dcin4X7K.js";import"./rounded-DV--YyXZ.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLlwZa_P.js";import"./index-BJpyORQ1.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSFadeOut-DspUgE_n.js";import"./FSImage-h31fZ2ZV.js";import"./FSImageUI-DsRk8HYl.js";import"./VImg-fqzqBs6j.js";import"./transition-CjAUwc8X.js";import"./index-7uazTp-I.js";import"./useImages-BuJqI5a_.js";import"./composableFactory-C8FDmN3y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BNfzEUgq.js";import"./FSIconCard-DZIgHLAP.js";import"./elevation-BoErLJ_a.js";const j=g({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,$,h,R,x,y){return i(),V(v,L({variant:"default"},e.$attrs),A({_:2},[m(e.$slots,(c,o)=>({name:o,fn:r(k=>[I(e.$slots,o,M(Z(k)))])}))]),1040)}const l=w(j,[["render",z]]),O=g({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,$,h,R,x,y){return i(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t(B)]),default:r(()=>[t(p,{gap:"32px"},{default:r(()=>[(i(),u(d,null,m(5,c=>t(p,{key:c,gap:"16px"},{default:r(()=>[t(s,{variant:"text-h3"}),t(p,null,{default:r(()=>[(i(),u(d,null,m(4,o=>t(s,{key:o,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=w(O,[["render",P]]),T=`<template>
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
