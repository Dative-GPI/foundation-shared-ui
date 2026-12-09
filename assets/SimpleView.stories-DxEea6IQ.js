import{ag as w,ah as _,ai as V,aj as L,aw as s,m as A,ao as a,ak as r,at as I,au as M,av as Z,b as t,am as u,F as d,B as j}from"./iframe-CpDIKE2Z.js";import{_ as v}from"./FSBaseView-BBCDcSa8.js";import{F as D,a as $}from"./FSButtonRemove-CANfNiRu.js";import{F as m}from"./FSLoader-aHYATYPz.js";import{F as i}from"./FSCol-DM-J39u1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./FSText-BYQC3Ic2.js";import"./useColors-XCLOboem.js";import"./useSlots-DX8zQT0g.js";import"./FSBreadcrumbs-Xv9Gk020.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-BxheYAw6.js";import"./FSIcon-Cv5b5_mw.js";import"./VIcon-CmS8jMLd.js";import"./color-BSsA12K0.js";import"./size-Ch-ygs-7.js";import"./router-CtJoThph.js";import"./density-mEOx1O6m.js";import"./rounded-Bk_lWwAF.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSImage-C1_XnftG.js";import"./FSImageUI-C90yUoFo.js";import"./VImg-B9p2f7Ku.js";import"./transition-BWXIfkkm.js";import"./index-D8nFqSiv.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";import"./FSIconCard-BMszmdLv.js";import"./elevation-DDQ2H167.js";const E=w({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,h,x,B,R,k){return a(),V(v,A({variant:"default"},e.$attrs),L({_:2},[s(e.$slots,(c,p)=>({name:p,fn:r(y=>[I(e.$slots,p,M(Z(y)))])}))]),1040)}const l=_(E,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,B,R,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,s(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,s(4,p=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
          { title: 'Lorem', to: '/' },
          { title: 'MIZAR CDC', disabled: true }
        ];

    return {
      breadcrumbs
    };
  }
});
<\/script>
`,je={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},o={render:()=>j(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},n={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:D,FSButtonRemove:$,FSLoader:m,FSCol:i},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},Ee=["Default","Classic"];var S,b,F;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => h(SimpleViewDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: SimpleViewDefaultSource } } }
}`,...(F=(b=o.parameters)==null?void 0:b.docs)==null?void 0:F.source}}};var f,C,g;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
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
}`,...(g=(C=n.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};export{n as Classic,o as Default,Ee as __namedExportsOrder,je as default};
