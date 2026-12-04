import{ad as b,ae as f,af as v,ag as w,aw as V,m as y,al as B,am as R,ah as L,ar as _,as as h,at as k}from"./iframe-DXtIDDGi.js";import{F as x}from"./FSBaseView-Dhql52iB.js";import{F as d,a as F}from"./FSButtonRemove-C7JG9PYn.js";import{F as c}from"./FSLoader-BTXtLmr3.js";import{F as u}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useBreakpoints-NU2m1vFX.js";import"./FSText-CvrXZ9l8.js";import"./useColors-DbidNPa-.js";import"./useSlots-DAYNJ7Da.js";import"./FSBreadcrumbs-nSPR1WWV.js";import"./FSSpan-Bp9Bjgpc.js";import"./FSIcon-DgFNltrl.js";import"./VIcon-CWz0YBAd.js";import"./color-CiZNKEHW.js";import"./size-BYy0uziP.js";import"./router-CtsEK4aj.js";import"./density-DjRrwrpK.js";import"./rounded-CS5t-qw8.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./intersectionObserver-DE_1t0jw.js";import"./VSlideGroup-D9-qW5T3.js";import"./index-KqrmgjWc.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSImage-CAkssBKK.js";import"./FSImageUI-C_gZhTtO.js";import"./VImg-D62Dk3q8.js";import"./transition-9tt8Ko_E.js";import"./index-Cb9y5HRs.js";import"./useImages-NPpbNHzx.js";import"./composableFactory-BFCuaLUG.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BVY363Lb.js";import"./FSIconCard-DLsngm4R.js";import"./elevation-BvyDh-WW.js";const D=b({name:"FSSimpleView",components:{FSBaseView:x}});function A(e,t,I,M,Z,$){const C=B("FSBaseView");return R(),v(C,y({variant:"default"},e.$attrs),w({_:2},[V(e.$slots,(j,a)=>({name:a,fn:L(g=>[_(e.$slots,a,h(k(g)))])}))]),1040)}const n=f(D,[["render",A]]),ke={title:"Shared/Components/views/SimpleView",component:n,tags:["autodocs"],argTypes:{}},o={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:(e,{argTypes:t})=>({components:{FSSimpleView:n,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:e}},template:`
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
