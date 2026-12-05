import{aa as w,af as _,ag as V,ah as A,au as p,m as L,am as a,ai as r,ar as I,as as M,at as Z,b as t,ak as u,F as d,A as E}from"./iframe-DCShB-YT.js";import{_ as D}from"./FSBaseView-2oDZMtma.js";import{F as v,a as $}from"./FSButtonRemove-D7x2PfoX.js";import{F as m}from"./FSLoader-DqBrYnTa.js";import{F as i}from"./FSCol-CW9w_jFJ.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BRUz8C5e.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./FSText-BhZEvkyh.js";import"./useColors-DV2JO-RJ.js";import"./useSlots-BCTY6I8h.js";import"./FSBreadcrumbs-CdrfKUyA.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./color-D-eh9wYE.js";import"./size-BeVhU3ol.js";import"./router-zEdBB9lq.js";import"./density-SMNsfjKz.js";import"./rounded-D7XKqZwP.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSCard-BX1Lphlb.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BowKuZQZ.js";import"./index-BWWq-r2K.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSFadeOut-mPGfDtM9.js";import"./FSImage-DKqE3YO1.js";import"./FSImageUI-DE1Mp9-d.js";import"./VImg-n3OB9Ox1.js";import"./transition-zT-vWVdu.js";import"./index-UiRQittj.js";import"./useImages-Dx0E8Del.js";import"./composableFactory-Xnzj5c_Y.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQwMK_B1.js";import"./FSIconCard-J98aUy16.js";import"./elevation-cW7DwKlx.js";const j=w({name:"FSSimpleView",components:{FSBaseView:D}});function z(e,h,x,R,B,k){return a(),V(D,L({variant:"default"},e.$attrs),A({_:2},[p(e.$slots,(c,s)=>({name:s,fn:r(y=>[I(e.$slots,s,M(Z(y)))])}))]),1040)}const l=_(j,[["render",z]]),O=w({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function P(e,h,x,R,B,k){return a(),V(l,{title:e.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:e.breadcrumbs},{toolbar:r(()=>[t(v),t($)]),default:r(()=>[t(i,{gap:"32px"},{default:r(()=>[(a(),u(d,null,p(5,c=>t(i,{key:c,gap:"16px"},{default:r(()=>[t(m,{variant:"text-h3"}),t(i,null,{default:r(()=>[(a(),u(d,null,p(4,s=>t(m,{variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const N=_(O,[["render",P]]),T=`<template>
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
