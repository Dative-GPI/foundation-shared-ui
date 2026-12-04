import n from"./FSIconField-yHxK-fM-.js";import{_ as a}from"./FSSlideGroup-56Hk-Ipe.js";import{_ as s}from"./FSFadeOut-C3ICZZWc.js";import{F}from"./FSButton-Cxf3xCJ4.js";import{_ as d}from"./FSWindow-aDq__uXc.js";import{F as S}from"./FSText-BTB6CV5U.js";import{_ as l,a as p}from"./FSTab-CnGXKUrd.js";import{F as c}from"./FSCol-BisTvxip.js";import"./iframe-Bns9NQvz.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-DBDHPobp.js";import"./FSWrapGroup-DBa4qSd2.js";import"./useSlots-CBaAnHrY.js";import"./useColors-DMslDC7c.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VIcon-Ctw1uxON.js";import"./color-CsOgBmzK.js";import"./size-BQfbS-ay.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./VInput-COJnSzAm.js";import"./transition-C8IOkPaZ.js";import"./density-Ck3Cgj2J.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSSpan-BnfpebKd.js";import"./FSRow-BXtkxrak.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./VLabel-CkDZnaC1.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./intersectionObserver-BY0nEVbd.js";import"./anchor-DRO528L2.js";import"./rounded-DRXG9ws9.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D-xfs-_K.js";import"./FSIcon-BvPbSLLd.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSRouterLink--Gzry7sP.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./VWindowItem-Deu9_WsA.js";import"./lazy-Bqch8qpe.js";import"./VBtn-DsOa8P18.js";import"./border-Dyg7DZSZ.js";import"./elevation--aePn05g.js";import"./variant-BDAFCXz4.js";import"./position-DrIlzl13.js";import"./router-0hoWCn6U.js";import"./index-CkJBgXCJ.js";import"./scopeId-CjhUNWqp.js";const bo={title:"Shared/Components/Tests",component:p,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:(m,{argTypes:e})=>({components:{FSTabs:p,FSTab:l,FSText:S,FSWindow:d,FSCol:c,FSFadeOut:s,FSSlideGroup:a,FSButton:F,FSIconField:n},props:Object.keys(e),setup(){return{...m}},template:`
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
    `})},_o=["Variations"];var t,r,i;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    args: {
      tab1: 0,
      tab2: 0
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTabs, FSTab, FSText, FSWindow, FSCol, FSFadeOut, FSSlideGroup, FSButton, FSIconField },
    props: Object.keys(argTypes),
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
}`,...(i=(r=o.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{o as Variations,_o as __namedExportsOrder,bo as default};
