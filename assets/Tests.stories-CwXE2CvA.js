import e from"./FSIconField-CUAYutSt.js";import{_ as n}from"./FSSlideGroup-UxsJGZ7L.js";import{_ as a}from"./FSFadeOut-TZ1GTwgC.js";import{_ as F}from"./FSButton-D0nSQksc.js";import{_ as s}from"./FSWindow-Dyg5PXiW.js";import{_ as d}from"./FSText-DXWjq02O.js";import{_ as S,a as m}from"./FSTab-B03xd6ts.js";import{F as l}from"./FSCol-BiSBu27b.js";import"./iframe-Duwswhw1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-8NnOeMxZ.js";import"./FSWrapGroup-CeDj17yL.js";import"./useSlots-vaak-Ik_.js";import"./useColors-DsH6avu4.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VIcon-9wuBKOGH.js";import"./color-BQIPoXNI.js";import"./size-Bhstv1GU.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./VInput-D4JaZ_2l.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./FSSpan-CqXvgxxs.js";import"./FSRow-CyEp6LcL.js";import"./useRules-CDOpGWQI.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./intersectionObserver-Cz50ouP1.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./FSIcon-BQceSjse.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSRouterLink-BGcZDD54.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./VWindowItem-CzdAdAhz.js";import"./lazy-C_TQXWYJ.js";import"./VBtn-HwK00jf9.js";import"./border-CmqdsQQ4.js";import"./elevation-DG6H6SV0.js";import"./variant-DLNamOWj.js";import"./position-CdBOdUB1.js";import"./router-C0fN-AED.js";import"./index-SRdjOBjP.js";import"./scopeId-Ii0jzBE6.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
