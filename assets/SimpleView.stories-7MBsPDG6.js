import{ap as _,aw as V,aD as a,ax as x,az as r,b as e,aB as s,F as l,aL as c,B as v}from"./iframe-DE0PSNpF.js";import{F as p}from"./FSSimpleView-nWdTPn8U.js";import{_ as f,a as g}from"./FSButtonRemove-p0xOKOyZ.js";import{F as m}from"./FSLoader-oD3FVGdl.js";import{F as i}from"./FSCol-SFln5q6S.js";import"./preload-helper-Dp1pzeXC.js";import"./FSBaseView-B21sk7Av.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./FSText-BHJjQfdE.js";import"./useColors-Fl1lmcuN.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";import"./FSBreadcrumbs-JXX0vDwf.js";import"./FSSpan-Dc3tA2yx.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./color-CSCN9iko.js";import"./size-_Zvqg3hZ.js";import"./router-DYlWxc7o.js";import"./density-D8tUBPLx.js";import"./rounded-DdyJDo-i.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSRouterLink-peYKLZ9L.js";import"./FSCard-DTGX-Qok.js";import"./VProgressCircular-CfHOzanm.js";import"./intersectionObserver-DXovxQU9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSImage-BDLr84Hw.js";import"./FSImageUI-Cg1VHJX8.js";import"./useEagerImages-CInM4t1o.js";import"./VImg-D_d_1EC7.js";import"./transition-CCN_XYGc.js";import"./index-BgljU0R7.js";import"./useImages-qBmENObf.js";import"./composableFactory-C5I9e1F_.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CG3T0r92.js";import"./FSIconCard-DgfnLEnJ.js";import"./elevation-DGIbz1Az.js";const B=_({name:"SimpleViewDefault",setup(){return{breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]}}});function R(t,y,L,A,I,M){return a(),x(p,{title:t.$tr("ui.examples.mizar-cdc","MIZAR CDC"),breadcrumbs:t.breadcrumbs},{toolbar:r(()=>[e(f),e(g)]),default:r(()=>[e(i,{gap:"32px"},{default:r(()=>[(a(),s(l,null,c(5,w=>e(i,{key:w,gap:"16px"},{default:r(()=>[e(m,{variant:"text-h3"}),e(i,null,{default:r(()=>[(a(),s(l,null,c(4,D=>e(m,{key:D,variant:"text-body"})),64))]),_:1})]),_:1})),64))]),_:1})]),_:1},8,["title","breadcrumbs"])}const h=V(B,[["render",R]]),k=`<template>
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
`,ye={title:"Shared/Components/views/SimpleView",component:p,tags:["autodocs"],argTypes:{}},o={render:()=>v(h),parameters:{controls:{disable:!0},docs:{source:{code:k}}}},n={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:p,FSButtonEdit:f,FSButtonRemove:g,FSLoader:m,FSCol:i},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},Le=["Default","Classic"];var u,d,S;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
