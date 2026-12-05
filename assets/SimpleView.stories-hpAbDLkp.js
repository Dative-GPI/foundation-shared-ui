import{ag as w,ah as _,ai as V,aj as A,aw as p,m as L,ao as a,ak as r,at as I,au as M,av as Z,b as t,am as u,F as d,A as j}from"./iframe-ChWg1bO0.js";import{_ as v}from"./FSBaseView-BoGOUe9-.js";import{F as D,a as $}from"./FSButtonRemove-jhoTl6BL.js";import{F as m}from"./FSLoader-g1qUD_xw.js";import{F as i}from"./FSCol-COe1NFk4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSText-jFLrOBk9.js";import"./useColors-is7B3m9j.js";import"./useSlots-DBH3ABeW.js";import"./FSBreadcrumbs-AHND-KMO.js";import"./FSSpan-77fyAZvC.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./color-D4e_dZpm.js";import"./size-CngttphG.js";import"./router-3JlcL8q3.js";import"./density-OKRASUA3.js";import"./rounded-BtWJHexY.js";import"./VDefaultsProvider-C3GIxot4.js";import"./FSSlideGroup-DuOnX67f.js";import"./FSButtonNextIcon-BDvP7Ief.js";import"./FSButton-BMjJkItZ.js";import"./FSRouterLink-CF3ryPgf.js";import"./FSCard-B5u5-E6q.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./intersectionObserver-D-TFQjrw.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DsiII2Cc.js";import"./index-rGAyaoUO.js";import"./group-DT13Ga8j.js";import"./VSlideGroupItem-CLbp-mEH.js";import"./FSFadeOut-DQpD8SKh.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./VImg-C0XMNFpw.js";import"./transition-DD5wxsg9.js";import"./index-DPanDaW9.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./FSIconCard-D9YxgpgX.js";import"./elevation-DiSDk9It.js";const E=w({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,h,x,R,B,k){return a(),V(v,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,s)=>({name:s,fn:r(y=>[I(e.$slots,s,M(Z(y)))])}))]),1040)}const l=_(E,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,R,B,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,p(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,p(4,s=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
`,Ze={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},o={render:()=>j(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},n={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:D,FSButtonRemove:$,FSLoader:m,FSCol:i},props:Object.keys(e),setup(){return{args:e}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},je=["Default","Classic"];var S,b,F;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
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
}`,...(g=(C=n.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};export{n as Classic,o as Default,je as __namedExportsOrder,Ze as default};
