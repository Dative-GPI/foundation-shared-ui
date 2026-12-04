import{ad as b,ae as f,af as v,ag as w,aw as V,m as y,al as B,am as R,ah as L,ar as _,as as h,at as k}from"./iframe-Bns9NQvz.js";import{F as x}from"./FSBaseView-B3GpgM0M.js";import{F as d,a as F}from"./FSButtonRemove-CWieH9vQ.js";import{F as c}from"./FSLoader-BpePMl0Q.js";import{F as u}from"./FSCol-BisTvxip.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSText-BTB6CV5U.js";import"./useColors-DMslDC7c.js";import"./useSlots-CBaAnHrY.js";import"./FSBreadcrumbs-uORx3xTQ.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./router-0hoWCn6U.js";import"./density-Ck3Cgj2J.js";import"./rounded-DRXG9ws9.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSImage-Cvg8h9oc.js";import"./FSImageUI-DZJaqPZU.js";import"./VImg-d5paW-Z_.js";import"./transition-C8IOkPaZ.js";import"./index-D-xfs-_K.js";import"./useImages-O8Ss24Q6.js";import"./composableFactory-rf5m9pV5.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CGnxABCm.js";import"./FSIconCard-CnrwsoiQ.js";import"./elevation--aePn05g.js";const D=b({name:"FSSimpleView",components:{FSBaseView:x}});function A(e,t,I,M,Z,$){const C=B("FSBaseView");return R(),v(C,y({variant:"default"},e.$attrs),w({_:2},[V(e.$slots,(j,a)=>({name:a,fn:L(g=>[_(e.$slots,a,h(k(g)))])}))]),1040)}const n=f(D,[["render",A]]),ke={title:"Shared/Components/views/SimpleView",component:n,tags:["autodocs"],argTypes:{}},o={args:{title:"MIZAR CDC",breadcrumbs:[{title:"Lorem",to:"/"},{title:"MIZAR CDC",disabled:!0}]},render:(e,{argTypes:t})=>({components:{FSSimpleView:n,FSButtonEdit:F,FSButtonRemove:d,FSLoader:c,FSCol:u},props:Object.keys(t),setup(){return{args:e}},template:`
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
