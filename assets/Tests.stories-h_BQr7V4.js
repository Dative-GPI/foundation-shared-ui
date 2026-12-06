import e from"./FSIconField-Do7QZ81W.js";import{_ as n}from"./FSSlideGroup-C3N-weAx.js";import{_ as a}from"./FSFadeOut-B6BfkPSn.js";import{_ as F}from"./FSButton-NYV3j1zR.js";import{_ as s}from"./FSWindow-CA2QFQ5d.js";import{_ as d}from"./FSText-DzRySWY-.js";import{_ as S,a as m}from"./FSTab-CkGR9zs5.js";import{F as l}from"./FSCol-CKZq2EvR.js";import"./iframe-DbScePhi.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-Bnv2wZQl.js";import"./FSWrapGroup-BiDnmmt1.js";import"./useSlots-B0rU1NU8.js";import"./useColors-DZetX1di.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./VSlideGroup-D93dHD5J.js";import"./index-BdAzZl9u.js";import"./group-DKKhCp81.js";import"./VIcon-De6Wyq1X.js";import"./color-C3mQ4Jzq.js";import"./size-Dkp-BpgF.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./VInput-DVgxgI8E.js";import"./transition-DsZ9EWaT.js";import"./density-DMBPOIZc.js";import"./FSTextField-DAhXrncv.js";import"./FSBaseField-DzYnv8zZ.js";import"./FSSpan-BessVZtE.js";import"./FSRow-KxCttluq.js";import"./useRules-Cw6e8bKE.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CwsUju1E.js";import"./VField-Oo4CAk2V.js";import"./VLabel-DrK9rMMS.js";import"./loader-DIj_MF76.js";import"./VProgressLinear-9L4zY-d0.js";import"./intersectionObserver-ze4CBjuC.js";import"./anchor-C1eEl0Tq.js";import"./rounded-lfFEd5Ga.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DsF6priO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BZ2Mj75K.js";import"./FSIcon-wxqPtTHy.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSRouterLink-TpoWe-yy.js";import"./FSCard-BBWKVJLI.js";import"./VProgressCircular-CAc1zZbz.js";import"./VWindowItem-GBcD-YFq.js";import"./lazy-bFrQcmNr.js";import"./VBtn-BKDzlutA.js";import"./border-Cf6HGaa6.js";import"./elevation-BrfciMWJ.js";import"./variant-CB4J1Ndf.js";import"./position-51JjL6OW.js";import"./router-BkDkTpUB.js";import"./index-loGY-G00.js";import"./scopeId-GFUAXvVa.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
