import{af as g,ag as b,ah as f,ai as v,ay as w,m as V,an as B,ao as R,aj as y,at as L,au as _,av as h}from"./iframe-C6XcUpek.js";import{F as k}from"./FSBaseView-CxbZIiXO.js";import{F as S,a as d}from"./FSButtonRemove-BUtpkSzc.js";import{F}from"./FSLoader-CDG58GE4.js";import{F as c}from"./FSCol-D0cfG9wp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSText-ByvVNocT.js";import"./useColors-B7w7mNm3.js";import"./useSlots-q4jxVzfx.js";import"./FSBreadcrumbs-CWPF3CpW.js";import"./FSSpan-CZVQP_Q4.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./router-DDH90FhI.js";import"./density-BkucZmPB.js";import"./rounded-BWTlvFTj.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./VImg-CSoXHrHq.js";import"./transition-CmB_j7Dq.js";import"./index-CuNRufVb.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSIconCard-CHNgtWNx.js";import"./elevation-DRkgCbs_.js";const x=g({name:"FSSimpleView",components:{FSBaseView:k}});function D(t,A,I,M,Z,j){const u=B("FSBaseView");return R(),f(u,V({variant:"default"},t.$attrs),v({_:2},[w(t.$slots,($,n)=>({name:n,fn:y(C=>[L(t.$slots,n,_(h(C)))])}))]),1040)}const r=b(x,[["render",D]]),kt={title:"Shared/Components/views/SimpleView",component:r,tags:["autodocs"],argTypes:{}},e={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:t=>({components:{FSSimpleView:r,FSButtonEdit:d,FSButtonRemove:S,FSLoader:F,FSCol:c},props:Object.keys(t),setup(){return{args:t}},template:`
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
    `})},xt=["Default","Classic"];var a,i,p;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(l=(s=o.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};export{o as Classic,e as Default,xt as __namedExportsOrder,kt as default};
