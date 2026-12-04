import e from"./FSIconField-CP10mo6A.js";import{_ as n}from"./FSSlideGroup-Hp1I-UdC.js";import{_ as a}from"./FSFadeOut-CmsJ6mTA.js";import{F}from"./FSButton-4CHE5SBg.js";import{_ as s}from"./FSWindow-DS8l8V0L.js";import{F as d}from"./FSText-D9E-gXV9.js";import{_ as S,a as m}from"./FSTab-PkjiMzh_.js";import{F as l}from"./FSCol-dFQJg_tX.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DPE67ExO.js";import"./FSWrapGroup-JYrtVcLu.js";import"./useSlots-PshumQhB.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./VSlideGroupItem-BP2USI_k.js";import"./VInput-DT7spkfJ.js";import"./transition-BGx4dyRK.js";import"./density-BO_3Fu6Z.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./FSRow-DEtD5hfe.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./VLabel-BPHFbvxB.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./intersectionObserver-Ccqvfd_E.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-hogOzKZg.js";import"./forwardRefs-C-GTDzx5.js";import"./index-5jHbMU5G.js";import"./FSIcon-DaXlGfLM.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./VWindowItem-B1S0xxtA.js";import"./lazy-B9IDCka2.js";import"./VBtn-BlajxceP.js";import"./border-C5_7ChDw.js";import"./elevation-C_ATaTfY.js";import"./variant-DrXXqKVK.js";import"./position-ucbMbeRD.js";import"./router-CpU6c2kN.js";import"./index-DQw4OJGR.js";import"./scopeId-BOjS5wsO.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
