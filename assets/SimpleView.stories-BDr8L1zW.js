import{ad as b,ae as f,af as v,ag as w,aw as V,m as y,al as B,am as R,ah as L,ar as _,as as h,at as k}from"./iframe-BA_5j3Yx.js";import{F as x}from"./FSBaseView-CNecvM-8.js";import{F as d,a as F}from"./FSButtonRemove-CEPF9AhI.js";import{F as c}from"./FSLoader-B5BUhDEP.js";import{F as u}from"./FSCol-DsQBcOF1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSText-D7oq31NB.js";import"./useColors-DoMEMiiA.js";import"./useSlots-198ZAz2t.js";import"./FSBreadcrumbs-BZXqjZWo.js";import"./FSSpan-B4FaiMu-.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./router-DZE3r695.js";import"./density-CwoznOpw.js";import"./rounded-FgSGa9rN.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSSlideGroup-COLyeAiC.js";import"./FSButtonNextIcon-CtpdBpVC.js";import"./FSButton-KNHNJCt6.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";import"./VSlideGroup-BLW3G-H1.js";import"./index-BKzF_qPE.js";import"./group-DfpjW3zB.js";import"./VSlideGroupItem-LwcG536P.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSImage-DxHm_23s.js";import"./FSImageUI-DgYYMmJh.js";import"./VImg-NchEJ6yF.js";import"./transition-D8CuXEPr.js";import"./index-B8NMjeEA.js";import"./useImages-aekmuIAw.js";import"./composableFactory-dL1w0j3x.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVH0TQsE.js";import"./FSIconCard-DsBLk_nT.js";import"./elevation-ElXkXt10.js";const D=b({name:"FSSimpleView",components:{FSBaseView:x}});function A(e,t,I,M,Z,$){const C=B("FSBaseView");return R(),v(C,y({variant:"default"},e.$attrs),w({_:2},[V(e.$slots,(j,a)=>({name:a,fn:L(g=>[_(e.$slots,a,h(k(g)))])}))]),1040)}const n=f(D,[["render",A]]),ke={title:"Shared/Components/views/SimpleView",component:n,tags:["autodocs"],argTypes:{}},o={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:(e,{argTypes:t})=>({components:{FSSimpleView:n,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:e}},template:`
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
    `})},r={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:(e,{argTypes:t})=>({components:{FSSimpleView:n,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:e}},template:`
      <FSSimpleView v-bind="args">
        <FSCol height="fill" style="background-color: purple;">
        </FSCol>
      </FSSimpleView>
    `})},xe=["Default","Classic"];var i,p,s;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args, { argTypes }) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(argTypes),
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
}`,...(s=(p=o.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var m,l,S;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    title: 'MIZAR CDC',
    breadcrumbs: [
      { title: 'Lorem', to: '/' },
      { title: 'MIZAR CDC', disabled: true }
    ],
  },
  render: (args, { argTypes }) => ({
    components: { FSSimpleView, FSButtonEdit, FSButtonRemove, FSLoader, FSCol },
    props: Object.keys(argTypes),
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
}`,...(S=(l=r.parameters)==null?void 0:l.docs)==null?void 0:S.source}}};export{r as Classic,o as Default,xe as __namedExportsOrder,ke as default};
