import{af as g,ak as w,al as V,am as L,az as m,m as A,ar as i,an as r,aw as I,ax as M,ay as Z,b as t,ap as u,F as d,B as E}from"./iframe-DroBzPkr.js";import{_ as v}from"./FSBaseView-UTQVhlma.js";import{_ as D,a as $}from"./FSButtonRemove-Cg4aMvzv.js";import{F as s}from"./FSLoader-DTQnvU58.js";import{F as p}from"./FSCol-Dz7iMIFH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BGc1z4Ma.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./FSText-vgHZ-RwU.js";import"./useColors-C-alLrGn.js";import"./useSlots-DgjIzSMg.js";import"./FSBreadcrumbs-Q_TNm-WY.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./color-Do4nOKER.js";import"./size-CkgZIkpb.js";import"./router-RYvRcL8K.js";import"./density-BKysrYra.js";import"./rounded-OxW_wOKs.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSFadeOut-DVFrzpvh.js";import"./FSImage-BZ-QDXer.js";import"./FSImageUI-PrTaIGdM.js";import"./VImg-CHM_4w1w.js";import"./transition-D8RmgN6H.js";import"./index-D_n6BQb4.js";import"./useImages-C50KCFfS.js";import"./composableFactory-DJsn40CW.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BXWxVTjz.js";import"./FSIconCard-Bb-Zwvfu.js";import"./elevation-137tbTUW.js";const j=g({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,B,x,R,h,k){return i(),V(v,A({variant:"default"},e.$attrs),L({_:2},[m(e.$slots,(c,o)=>({name:o,fn:r(y=>[I(e.$slots,o,M(Z(y)))])}))]),1040)}const l=w(j,[["render",z]]),O=g({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,B,x,R,h,k){return i(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(p,{gap:"32px"},{default:r(()=>[(i(),u(d,null,m(5,c=>t(p,{key:c,gap:"16px"},{default:r(()=>[t(s,{variant:"text-h3"}),t(p,null,{default:r(()=>[(i(),u(d,null,m(4,o=>t(s,{key:o,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=w(O,[["render",P]]),T=`<template>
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
`,Ee={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},n={render:()=>E(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},a={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:D,FSButtonRemove:$,FSLoader:s,FSCol:p},props:Object.keys(e),setup(){return{args:e}},template:`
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
