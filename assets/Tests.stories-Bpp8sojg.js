import e from"./FSIconField-BqNfXZvU.js";import{_ as n}from"./FSSlideGroup-C7vwuNjw.js";import{_ as a}from"./FSFadeOut-GmNMJsYw.js";import{_ as F}from"./FSButton-2cbrHP3b.js";import{_ as s}from"./FSWindow-BsbpJ_Aj.js";import{_ as d}from"./FSText-DmbNpsZA.js";import{_ as S,a as m}from"./FSTab-C5oFJP7x.js";import{F as l}from"./FSCol-DTldi-Hq.js";import"./iframe-CkC45jAy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-6B5bup07.js";import"./FSWrapGroup-Ccx_h4Fg.js";import"./useSlots-CKYINoUb.js";import"./useColors-BPnqWDtq.js";import"./css-CzU187de.js";import"./useBreakpoints-CkGckYhj.js";import"./VSlideGroup-bvzmESIM.js";import"./index-BP3LWmJf.js";import"./group-Ccn3b0dJ.js";import"./VIcon-CdtM-kKo.js";import"./color-CeUo9Cvb.js";import"./size-Dpp-Nah2.js";import"./VSlideGroupItem-CpTUKd2a.js";import"./VInput-CJPu8h-W.js";import"./transition-BAHyRWKk.js";import"./density-D_Y6eBsA.js";import"./FSTextField-Bu1jQwms.js";import"./FSBaseField-CoM_WPvN.js";import"./FSSpan-DWR0FWec.js";import"./FSRow-CfxGF3lD.js";import"./useRules-BXgbV_Io.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BBwFQ8Gz.js";import"./VField-Ba_y-uGj.js";import"./VLabel-BxoJ80u_.js";import"./loader-Cwv3c3T7.js";import"./VProgressLinear-Bf389hLX.js";import"./intersectionObserver-B0Nx4cg7.js";import"./anchor-tFamw4V2.js";import"./rounded-C57XKifA.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BMQtpPZn.js";import"./forwardRefs-C-GTDzx5.js";import"./index-eEZOnZF6.js";import"./FSIcon-B99MOAiC.js";import"./FSButtonNextIcon-BT3hKNRR.js";import"./FSRouterLink-DdMVO48O.js";import"./FSCard-DPrAgtxq.js";import"./VProgressCircular-By3910Lh.js";import"./VWindowItem-DB6Cu5Mx.js";import"./lazy-B7DjjUrR.js";import"./VBtn-BtAEmVpa.js";import"./border-SOpmvUX3.js";import"./elevation-Bxu9WcxU.js";import"./variant-Bdbixva5.js";import"./position-BrqkQ36v.js";import"./router-CQxsOXnD.js";import"./index-B_wRhrLL.js";import"./scopeId-3nkrrvQP.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
