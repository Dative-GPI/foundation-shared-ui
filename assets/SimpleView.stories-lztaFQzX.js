import{aa as w,af as _,ag as V,ah as A,au as p,m as L,am as a,ai as r,ar as I,as as M,at as Z,b as t,ak as u,F as d,A as E}from"./iframe-BEjr9Jrn.js";import{_ as D}from"./FSBaseView-BF2fQGor.js";import{F as v,a as $}from"./FSButtonRemove-C1S08yBh.js";import{F as m}from"./FSLoader-DWQaxJ45.js";import{F as i}from"./FSCol-MXFGcN6y.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CidnvX9G.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./FSText-Dbmnhgod.js";import"./useColors-DF2cp--9.js";import"./useSlots-CjlgMs9k.js";import"./FSBreadcrumbs-BPp5h0V0.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./VIcon-C5DkFJ4b.js";import"./color-DkzM4BZK.js";import"./size-BgQefr7L.js";import"./router-PYtsBSFe.js";import"./density-B6Tx7dh6.js";import"./rounded-kbkWuFJ2.js";import"./VDefaultsProvider-CrejH4xE.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSFadeOut-CK84LcnF.js";import"./FSImage-BwBpNEE0.js";import"./FSImageUI-CDE9tAFa.js";import"./VImg-5iBLpJQd.js";import"./transition-D5tC_p1s.js";import"./index-IKzGsZbb.js";import"./useImages-DbH4yEpM.js";import"./composableFactory-C0v9t0oI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ut9LZDA3.js";import"./FSIconCard-DEFzVYNo.js";import"./elevation-EwNqkIlJ.js";const j=w({name:"FSSimpleView",components:{FSBaseView:D}});function z(e,h,x,R,B,k){return a(),V(D,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,s)=>({name:s,fn:r(y=>[I(e.$slots,s,M(Z(y)))])}))]),1040)}const l=_(j,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,R,B,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(v),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,p(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,p(4,s=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
`,Ze={title:"Shared/Components/views/SimpleView",component:l,tags:["autodocs"],argTypes:{}},o={render:()=>E(N),parameters:{controls:{disable:!0},docs:{source:{code:T}}}},n={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:e=>({components:{FSSimpleView:l,FSButtonEdit:v,FSButtonRemove:$,FSLoader:m,FSCol:i},props:Object.keys(e),setup(){return{args:e}},template:`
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
}`,...(g=(C=n.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};export{n as Classic,o as Default,Ee as __namedExportsOrder,Ze as default};
