import{aa as g,ag as b,ah as v,ai as f,ay as w,m as V,an as B,ao as R,aj as y,at as L,au as _,av as h}from"./iframe-BaLUPea1.js";import{F as k}from"./FSBaseView-CpXlhQ6E.js";import{F as S,a as d}from"./FSButtonRemove-Bz6ZD1Gu.js";import{F}from"./FSLoader-BCE0Ug7E.js";import{F as c}from"./FSCol-dFQJg_tX.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSText-D9E-gXV9.js";import"./useColors-DQuKylj3.js";import"./useSlots-PshumQhB.js";import"./FSBreadcrumbs-DSxPPcCE.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./router-CpU6c2kN.js";import"./density-BO_3Fu6Z.js";import"./rounded-BmqS52hG.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./VImg-CDlrZXeL.js";import"./transition-BGx4dyRK.js";import"./index-5jHbMU5G.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSIconCard-CK3ObY3Q.js";import"./elevation-C_ATaTfY.js";const x=g({name:"FSSimpleView",components:{FSBaseView:k}});function D(t,A,I,M,Z,j){const u=B("FSBaseView");return R(),v(u,V({variant:"default"},t.$attrs),f({_:2},[w(t.$slots,($,n)=>({name:n,fn:y(C=>[L(t.$slots,n,_(h(C)))])}))]),1040)}const r=b(x,[["render",D]]),xt={title:"Shared/Components/views/SimpleView",component:r,tags:["autodocs"],argTypes:{}},e={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:d,FSButtonRemove:S,FSLoader:F,FSCol:c},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <template #toolbar>
          <FSButtonEdit />
          <FSButtonRemove />
        </template>

        <FSCol gap="32px">
          <template v-for="n in 5" :key="n">
            <FSCol gap="16px">
              <FSLoader variant="text-h3" />
              <FSCol>
                <FSLoader v-for="j in 4" variant="text-body" />
              </FSCol>
            </FSCol>
          </template>
        </FSCol>
      </FSSimpleView>
    `})},o={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:d,FSButtonRemove:S,FSLoader:F,FSCol:c},props:Object.keys(t),setup(){return{args:t}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},Dt=["Default","Classic"];var a,i,p;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
        <template #toolbar>
          <FSButtonEdit />
          <FSButtonRemove />
        </template>

        <FSCol gap="32px">
          <template v-for="n in 5" :key="n">
            <FSCol gap="16px">
              <FSLoader variant="text-h3" />
              <FSCol>
                <FSLoader v-for="j in 4" variant="text-body" />
              </FSCol>
            </FSCol>
          </template>
        </FSCol>
      </FSSimpleView>
    \`
  })
}`,...(p=(i=e.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};var m,s,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(l=(s=o.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};export{o as Classic,e as Default,Dt as __namedExportsOrder,xt as default};
