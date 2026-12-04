import e from"./FSIconField-CbSkbOoc.js";import{_ as n}from"./FSSlideGroup-BaZCbQ2G.js";import{_ as a}from"./FSFadeOut-BcG5oJmV.js";import{F}from"./FSButton-BWw-DcjC.js";import{_ as s}from"./FSWindow-D6cXl14o.js";import{F as d}from"./FSText-BA6K_Ux5.js";import{_ as S,a as m}from"./FSTab-hHjdH6cl.js";import{F as l}from"./FSCol-CyS6Xbs4.js";import"./iframe-DlyuLlRf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-CKw7xbTw.js";import"./FSWrapGroup-DnXTQpu8.js";import"./useSlots-BcMWqHgk.js";import"./useColors-DM2uc4hv.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./VSlideGroup-DFlbS9hc.js";import"./index-USpEXbTj.js";import"./group-qwIezQ_B.js";import"./VIcon-8GWb4HvZ.js";import"./color-Cc7hPuSA.js";import"./size-BRtepytB.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./VInput-DalkDNMl.js";import"./transition-DHy3m992.js";import"./density-CYCKSToe.js";import"./FSTextField-D0PPDsxX.js";import"./FSBaseField-CWq941Es.js";import"./FSSpan-DCcJhXII.js";import"./FSRow-Bf0_rEGm.js";import"./useRules-YyaAnVFL.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BU_cznCm.js";import"./VField-55e6gLBR.js";import"./VLabel-CHLyZ6U8.js";import"./loader-Dwzf3dWD.js";import"./VProgressLinear-BUuULMmj.js";import"./intersectionObserver-CUWXNr_f.js";import"./anchor-CrqI_jVN.js";import"./rounded-D8D6MXVY.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./forwardRefs-C-GTDzx5.js";import"./index-9C63Hyvt.js";import"./FSIcon-CkifHRCh.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSCard-d-UG1ugV.js";import"./VProgressCircular-CiEv4GLy.js";import"./VWindowItem-BmLNwxZk.js";import"./lazy-BpOh6EEu.js";import"./VBtn-CyG6XtxQ.js";import"./border-B-xsIC4j.js";import"./elevation-JLz0Qlkt.js";import"./variant-grU4c8dR.js";import"./position-BvIKENM5.js";import"./router-DjysLGqs.js";import"./index-udpLoWau.js";import"./scopeId-BMP1zl6p.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
