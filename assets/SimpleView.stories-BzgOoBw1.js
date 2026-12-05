import{aa as w,af as _,ag as V,ah as A,au as p,m as L,am as a,ai as r,ar as I,as as M,at as Z,b as t,ak as u,F as d,A as E}from"./iframe-CqaQTXhi.js";import{_ as D}from"./FSBaseView-DDHf00sB.js";import{F as v,a as $}from"./FSButtonRemove-CuFxCapE.js";import{F as m}from"./FSLoader-Cn4ADndb.js";import{F as i}from"./FSCol-Cwu5D1SH.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-KyG-G4t4.js";import"./css-CTi5GDz8.js";import"./useBreakpoints-7I0ayDPc.js";import"./FSText-D37cMHUP.js";import"./useColors-CW83VpO0.js";import"./useSlots-j8gPBmhn.js";import"./FSBreadcrumbs-8duMaLUB.js";import"./FSSpan-Cigt6HQ5.js";import"./FSIcon-BsqnJI98.js";import"./VIcon-DOwf5xO9.js";import"./color-uQlCN3pX.js";import"./size-DyCck3zO.js";import"./router-D6I3ueXX.js";import"./density-HjwagAH_.js";import"./rounded-DuTI7A7b.js";import"./VDefaultsProvider-WTYbr8Xj.js";import"./FSSlideGroup-DFA1sMf8.js";import"./FSButtonNextIcon-DG0PNbIs.js";import"./FSButton-DCNW1ZiI.js";import"./FSRouterLink-Bcec8x0Q.js";import"./FSCard-DJEuwrFk.js";import"./VProgressCircular-Bj1JBNa6.js";import"./intersectionObserver-BbWUxd57.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BwcSqDQX.js";import"./index-GbsXjlHU.js";import"./group-CV58SCwO.js";import"./VSlideGroupItem-BrIPr7cD.js";import"./FSFadeOut-TuKQc4Tg.js";import"./FSImage-BKJEq3zw.js";import"./FSImageUI-BIMNX4JA.js";import"./VImg-Cp6dxyK8.js";import"./transition-cZksfqAw.js";import"./index-Cqbt-H4n.js";import"./useImages-BzI7XPWC.js";import"./composableFactory-BlDK59NH.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C1SkQV_7.js";import"./FSIconCard-I8wtYV9R.js";import"./elevation-DTU_jagA.js";const j=w({name:"FSSimpleView",components:{FSBaseView:D}});function z(e,h,x,R,B,k){return a(),V(D,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,s)=>({name:s,fn:r(y=>[I(e.$slots,s,M(Z(y)))])}))]),1040)}const l=_(j,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,R,B,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(v),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,p(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,p(4,s=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
