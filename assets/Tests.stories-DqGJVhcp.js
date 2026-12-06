import e from"./FSIconField-DdWWITJM.js";import{_ as n}from"./FSSlideGroup-DVZUJeyr.js";import{_ as a}from"./FSFadeOut-D8HC-V5G.js";import{_ as F}from"./FSButton-DJyeefwW.js";import{_ as s}from"./FSWindow-Czu1IRfZ.js";import{_ as d}from"./FSText-D6D59gb_.js";import{_ as S,a as m}from"./FSTab-_dCBc63r.js";import{F as l}from"./FSCol-DN5hATBE.js";import"./iframe-BH4-ANPI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-C1LMcdKe.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./useSlots-DXLDqfrS.js";import"./useColors-b9iW5NUu.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VIcon-0QF0XkUq.js";import"./color-CVWm3h_d.js";import"./size-BHwM4Oob.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./VInput-CPA_bpAY.js";import"./transition-DVqul4Lb.js";import"./density-ByJsg2Df.js";import"./FSTextField-B_RoYreF.js";import"./FSBaseField-PjyyTPcu.js";import"./FSSpan-BL9yI-eD.js";import"./FSRow-CYsqV3ei.js";import"./useRules-BvF8CjO6.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BKmxq8Su.js";import"./VField-CLgoD6OQ.js";import"./VLabel-B2MRPALN.js";import"./loader-DjrS8I41.js";import"./VProgressLinear-BCLY0ADM.js";import"./intersectionObserver-DaRZEz1_.js";import"./anchor-kKhaUkDv.js";import"./rounded-Bn7wwJ26.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DbarXfNY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-TzuLTxkm.js";import"./FSIcon-BychSWsL.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSCard-BXDuTvED.js";import"./VProgressCircular-C61OlY_a.js";import"./VWindowItem-CXmH7jA-.js";import"./lazy-Bvwr_vlf.js";import"./VBtn-L89h7UfE.js";import"./border-fdcCeNVY.js";import"./elevation-D74fCQWm.js";import"./variant-CApI8qPr.js";import"./position-BS7OmHWJ.js";import"./router-DMfhxDrR.js";import"./index-DWfEsNbz.js";import"./scopeId-Bet7CSwW.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
