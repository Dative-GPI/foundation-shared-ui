import{ah as g,am as w,an as V,ao as A,aB as m,m as L,at as i,ap as r,ay as I,az as M,aA as Z,b as t,ar as u,F as d,B as E}from"./iframe-t61Uw_wq.js";import{_ as v}from"./FSBaseView-1NzcuqkH.js";import{_ as D,a as B}from"./FSButtonRemove-gzsWVqXb.js";import{F as s}from"./FSLoader-CASZ-SRY.js";import{F as p}from"./FSCol-Cd028VgW.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSText-nVm17Fai.js";import"./useColors-CDZmJYrK.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSBreadcrumbs-BSBJjjBU.js";import"./FSSpan-USu0kJ9F.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./color-DRizlGtg.js";import"./size-lrvAa6yI.js";import"./router-BjiUc8M1.js";import"./density-CJGqlnF4.js";import"./rounded-XVC80URW.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./VImg-Bc5hCEoO.js";import"./transition-BL3NSQLF.js";import"./index-r4WpFvsW.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./FSIconCard-D5q2MJov.js";import"./elevation-COjrnQjq.js";const j=g({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,$,h,R,x,y){return i(),V(v,L({variant:"default"},e.$attrs),A({_:2},[m(e.$slots,(c,o)=>({name:o,fn:r(k=>[I(e.$slots,o,M(Z(k)))])}))]),1040)}const l=w(j,[["render",z]]),O=g({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,$,h,R,x,y){return i(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t(B)]),default:r(()=>[t(p,{gap:"32px"},{default:r(()=>[(i(),u(d,null,m(5,c=>t(p,{key:c,gap:"16px"},{default:r(()=>[t(s,{variant:"text-h3"}),t(p,null,{default:r(()=>[(i(),u(d,null,m(4,o=>t(s,{key:o,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=w(O,[["render",P]]),T=`<template>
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
