import{ai as D,an as V,au as a,ao as v,aq as r,b as e,as as s,F as l,aC as u,B as x}from"./iframe-BZsqeLBb.js";import{F as p}from"./FSSimpleView-D1e2ZoFy.js";import{_ as f,a as g}from"./FSButtonRemove-DLKM16vT.js";import{F as m}from"./FSLoader-BpOhitlN.js";import{F as i}from"./FSCol-8MuK0pJp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseView-vV77jBBN.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSText-DdvOEDfn.js";import"./useColors-DeJ_VLVt.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSBreadcrumbs-veGeywOa.js";import"./FSSpan-DTzyEGSz.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./router-B8xzW6ez.js";import"./density-C-i1mD14.js";import"./rounded-CFzkBKl-.js";import"./VDefaultsProvider-D4zO_1do.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./VImg-BIJCW5vd.js";import"./transition-C0CBrYGi.js";import"./index-CZwCX5d2.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSIconCard-BCYeGhEa.js";import"./elevation-Bw2bGvmO.js";const B=D({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function R(t,y,L,A,I,M){return a(),v(p,{title:t.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:t.breadcrumbs},{toolbar:r(()=>[e(f),e(g)]),default:r(()=>[e(i,{gap:"32px"},{default:r(()=>[(a(),s(l,null,u(5,w=>e(i,{key:w,gap:"16px"},{default:r(()=>[e(m,{variant:"text-h3"}),e(i,null,{default:r(()=>[(a(),s(l,null,u(4,_=>e(m,{key:_,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const h=V(B,[["render",R]]),k=`<template>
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
