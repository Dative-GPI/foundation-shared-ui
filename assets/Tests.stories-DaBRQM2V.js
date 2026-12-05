import e from"./FSIconField-zZIKoY8f.js";import{_ as n}from"./FSSlideGroup-D5elD6ZD.js";import{_ as a}from"./FSFadeOut-A_NF1uyt.js";import{F}from"./FSButton-rojmkbRL.js";import{_ as s}from"./FSWindow-CNK2AvGU.js";import{F as d}from"./FSText-CsyEJBoc.js";import{_ as S,a as m}from"./FSTab-DfvFnwae.js";import{F as l}from"./FSCol-DHHZv121.js";import"./iframe-Cj2ttLEu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./useSlots-BCLRn2H4.js";import"./useColors-nOdo2XZ2.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./VSlideGroup-DJN6PIG2.js";import"./index-CrqLqI5l.js";import"./group-BBzqqZdw.js";import"./VIcon-CWaX5SSm.js";import"./color-Bv9JFTUI.js";import"./size-Bbp2depq.js";import"./VSlideGroupItem-CAnppEGw.js";import"./VInput-BkF0QTdO.js";import"./transition-CN7hegjx.js";import"./density-Dm6Mlz-a.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSSpan-DOE4Ga_2.js";import"./FSRow-BSlmTsCq.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./VLabel-Cf7YjJ7N.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./intersectionObserver-Dj6ccKpx.js";import"./anchor-CQvTtae8.js";import"./rounded-v9l-in7i.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./FSIcon-BBsQHmYN.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./VWindowItem-CpGa2P9A.js";import"./lazy-CGIAKWhl.js";import"./VBtn-D8YmihV8.js";import"./border-Bc8JJ6yi.js";import"./elevation-DFd_OhsK.js";import"./variant-CycCFDKT.js";import"./position-BcLJ4qTf.js";import"./router-BZm7qkai.js";import"./index-BUVokY3D.js";import"./scopeId-CG86n1Mt.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Two FSWindow </FSText>
        <FSWindow width="500px" :modelValue="args.tab1">
            <FSIconField />
        </FSWindow>
        <FSWindow width="500px" :modelValue="args.tab2">
            <template v-if="true">
              <FSCol>
                  <FSIconField />
              </FSCol>
            </template>
        </FSWindow>
      </div>
    `})},fo=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0
    }
  },
  render: (args) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSFadeOut, FSSlideGroup, FSButton, FSIconField },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <FSText> Two FSWindow </FSText>
        <FSWindow width="500px" :modelValue="args.tab1">
            <FSIconField />
        </FSWindow>
        <FSWindow width="500px" :modelValue="args.tab2">
            <template v-if="true">
              <FSCol>
                  <FSIconField />
              </FSCol>
            </template>
        </FSWindow>
      </div>
    \`,
  })
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,fo as __namedExportsOrder,_o as default};
