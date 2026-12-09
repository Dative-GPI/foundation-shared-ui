import{ag as w,ah as _,ai as V,aj as L,aw as s,m as A,ao as a,ak as r,at as I,au as M,av as Z,b as t,am as u,F as d,B as j}from"./iframe-BuabV4aR.js";import{_ as v}from"./FSBaseView-BIh_3KHs.js";import{F as D,a as $}from"./FSButtonRemove-BEyOBrkN.js";import{F as m}from"./FSLoader-BORkIKyP.js";import{F as i}from"./FSCol-6ZnQ5Nna.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-YYPS-wX9.js";import"./css-Ct5Cx4CD.js";import"./useBreakpoints-CHtCcuGl.js";import"./FSText-DyAHu9ZO.js";import"./useColors-Bp5teqI9.js";import"./useSlots-CXGi5-BT.js";import"./FSBreadcrumbs-BHVeS9Ar.js";import"./vuetify-CTP8_15k.js";import"./FSSpan-P1VVDxmF.js";import"./FSIcon-L7xyclwD.js";import"./VIcon-CYeE684j.js";import"./color-B3ryLaME.js";import"./size-CgWW4P6j.js";import"./router-DpLTZfLb.js";import"./density-CJI9eDgw.js";import"./rounded-CqJzQq8w.js";import"./VDefaultsProvider-DuDdkhb4.js";import"./FSSlideGroup-SnMnfEel.js";import"./FSButtonNextIcon-YKzAWwHP.js";import"./FSButton-D5PQo3XK.js";import"./FSRouterLink-DpY-GFvn.js";import"./FSCard-3HVhtEPx.js";import"./VProgressCircular-CEAjdkQu.js";import"./intersectionObserver-BGzEi87u.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CuFLQqvZ.js";import"./index-C-StIGJx.js";import"./group-BZuwE2X-.js";import"./VSlideGroupItem-FCjQIsfv.js";import"./FSFadeOut-iCdwo-OR.js";import"./FSImage-C1iyWyP8.js";import"./FSImageUI-DEyxKC_q.js";import"./VImg-DWFuitYq.js";import"./transition-zQ425ypI.js";import"./index-LqNL-8N0.js";import"./useImages-B_xN8QwN.js";import"./composableFactory-CfbOSGvi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CqtsMFxQ.js";import"./FSIconCard-BjetUAaT.js";import"./elevation-liCdYPpd.js";const E=w({name:"FSSimpleView",components:{FSBaseView:v}});function z(e,h,x,B,R,k){return a(),V(v,A({variant:"default"},e.$attrs),L({_:2},[s(e.$slots,(c,p)=>({name:p,fn:r(y=>[I(e.$slots,p,M(Z(y)))])}))]),1040)}const l=_(E,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,B,R,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(D),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,s(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,s(4,p=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
