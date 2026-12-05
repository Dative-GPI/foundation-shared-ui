import{ag as w,ah as _,ai as V,aj as A,aw as p,m as L,ao as a,ak as r,at as I,au as M,av as Z,b as t,am as u,F as d,A as j}from"./iframe-CTGJ999y.js";import{_ as v}from"./FSBaseView-BEHyPDAp.js";import{F as D,a as $}from"./FSButtonRemove-CtFkzDH3.js";import{F as m}from"./FSLoader-ByKUGuPb.js";import{F as i}from"./FSCol-CyzNIZtc.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./FSText-DyHD-Cuu.js";import"./useColors-DMbWQhWE.js";import"./useSlots-Ddz-sUtT.js";import"./FSBreadcrumbs-OPyc-YmD.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./color-CrtKpKh_.js";import"./size-EMVy5Yhj.js";import"./router-DeCoamTe.js";import"./density-DuAIjBIs.js";import"./rounded-D3Z7T7lV.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./VImg-BhO_DhkL.js";import"./transition-tS_9Udhu.js";import"./index-C1DMMsgz.js";import"./useImages-EUeAn5Qw.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./FSIconCard-BPR4u7Kf.js";import"./elevation-CHOzWQ59.js";const E=w({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,h,x,R,B,k){return a(),V(v,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,s)=>({name:s,fn:r(y=>[I(e.$slots,s,M(Z(y)))])}))]),1040)}const l=_(E,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,R,B,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,p(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,p(4,s=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
