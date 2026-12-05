import e from"./FSIconField-Hj008ZLw.js";import{_ as n}from"./FSSlideGroup-D94IRfZr.js";import{_ as a}from"./FSFadeOut-DshEFHmU.js";import{_ as F}from"./FSButton-iHA6xtM_.js";import{_ as s}from"./FSWindow-6Y423fbr.js";import{_ as d}from"./FSText-CCa8W54v.js";import{_ as S,a as m}from"./FSTab-Cmsk0Bz5.js";import{F as l}from"./FSCol-DTvp4F8g.js";import"./iframe-NOOuIVJP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DxK1Y2vA.js";import"./FSWrapGroup-3rklwckF.js";import"./useSlots-CU67mdLL.js";import"./useColors-C6HoPENk.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./VSlideGroup-DTDrPNIu.js";import"./index-BS_pflUw.js";import"./group-0sj8x2E-.js";import"./VIcon-C3YxqTUP.js";import"./color-DOKUdgvp.js";import"./size-Ct91e7g0.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./VInput-BxhlSq6N.js";import"./transition-CbLADWSe.js";import"./density-Df1sjp5q.js";import"./FSTextField-yxpzpg68.js";import"./FSBaseField-BkOwd1uu.js";import"./FSSpan-D97HOzGb.js";import"./FSRow-CSBPuudd.js";import"./useRules-D4-NOEXG.js";import"./attrs-MHE5gvkP.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./VLabel-DJLauuIs.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./intersectionObserver-B0YJ_XsX.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cf2gz_yp.js";import"./FSIcon-DFcSGj-g.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSRouterLink-DTf7F-eB.js";import"./FSCard-GHn5GFDo.js";import"./VProgressCircular-DqV_n_Pr.js";import"./VWindowItem-C_q4-tmV.js";import"./lazy-gPqAm9q-.js";import"./VBtn-DUlHoSEn.js";import"./border-Ku6wUD3-.js";import"./elevation-BvLzn9hC.js";import"./variant-DUzHwkW3.js";import"./position-2WiCTxP5.js";import"./router-rhnz5ukw.js";import"./index-IJo9QhLB.js";import"./scopeId-D4Vcdz7m.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
