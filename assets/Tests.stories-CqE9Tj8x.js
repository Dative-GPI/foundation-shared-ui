import e from"./FSIconField-RWfrz99O.js";import{_ as n}from"./FSSlideGroup-BuO7IA2l.js";import{_ as a}from"./FSFadeOut-C4fP6hv8.js";import{_ as F}from"./FSButton-1w0FEPc7.js";import{_ as s}from"./FSWindow-CPmMz1CP.js";import{_ as d}from"./FSText-DkBOd410.js";import{_ as S,a as m}from"./FSTab-CrZBvRVr.js";import{F as l}from"./FSCol-DCWHRCug.js";import"./iframe-ppFgzJ8E.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-l29Attvp.js";import"./FSWrapGroup-CPUKj4eU.js";import"./useSlots-BTEAcmOX.js";import"./useColors-D7kjvMUA.js";import"./css-ByeDdacI.js";import"./useBreakpoints-B_r3QWd7.js";import"./VSlideGroup-EuKzLccE.js";import"./index-Dn5VVAVP.js";import"./group-DPMxKbdl.js";import"./VIcon-D_8kZPtG.js";import"./color-DqIjgtG9.js";import"./size-CHQVpzsu.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./VInput-DjaPfJEa.js";import"./transition-D2-Y7a0H.js";import"./density-CUsFU21N.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./FSSpan-625qdm_i.js";import"./FSRow-Bpg41V8x.js";import"./useRules-DEqXviGL.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./VLabel-XtXR-qQO.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./intersectionObserver-jaWODp6l.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CXuLbqar.js";import"./forwardRefs-C-GTDzx5.js";import"./index-tCUyo4De.js";import"./FSIcon-DepzVkr4.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./FSRouterLink-BtdQPii8.js";import"./FSCard-Dl9topPq.js";import"./VProgressCircular-Cf6KGA9m.js";import"./VWindowItem-CmXrT2_I.js";import"./lazy-pdCrHzM5.js";import"./VBtn-BumHsgx7.js";import"./border-BckHgNlX.js";import"./elevation-CCrZPlNS.js";import"./variant-Do_C3kP5.js";import"./position-D00iF9WQ.js";import"./router-Dz17XxTY.js";import"./index-B5RYUIZG.js";import"./scopeId-DY9F8mgM.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,fo as __namedExportsOrder,bo as default};
