import{ag as g,al as w,am as V,an as A,aA as p,m as L,as as i,ao as r,ax as I,ay as M,az as Z,b as t,aq as u,F as d,B as E}from"./iframe-CkBeCRg1.js";import{_ as v}from"./FSBaseView-B9TY5V3G.js";import{_ as D,a as $}from"./FSButtonRemove-CbxNbY24.js";import{F as s}from"./FSLoader-KN3S_Lf-.js";import{F as m}from"./FSCol-DuxGvjN4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSText-CyKReT4f.js";import"./useColors-DXDGzb1e.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSBreadcrumbs-DlWgEjYU.js";import"./FSSpan-DBfiF-xO.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./router-CdDLp_WU.js";import"./density-CmXovJGs.js";import"./rounded-5pa_Yr3u.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./VImg-iqPmkQz6.js";import"./transition-DIJeF4Y_.js";import"./index-Dc-Krd6_.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSIconCard-B3EzreIO.js";import"./elevation-CKTqC80q.js";const j=g({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,B,x,R,h,y){return i(),V(v,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,o)=>({name:o,fn:r(k=>[I(e.$slots,o,M(Z(k)))])}))]),1040)}const l=w(j,[["render",z]]),O=g({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,B,x,R,h,y){return i(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(m,{gap:"32px"},{default:r(()=>[(i(),u(d,null,p(5,c=>t(m,{key:c,gap:"16px"},{default:r(()=>[t(s,{variant:"text-h3"}),t(m,null,{default:r(()=>[(i(),u(d,null,p(4,o=>t(s,{key:o,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const q=w(O,[["render",P]]),N=`<template>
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
`,Ee={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},n={render:()=>E(q),parameters:{controls:{disable:!0},docs:{source:{code:N}}}},a={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:D,FSButtonRemove:$,FSLoader:s,FSCol:m},props:Object.keys(e),setup(){return{args:e}},template:`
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
