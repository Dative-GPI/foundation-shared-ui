import e from"./FSIconField-BGbyaGtH.js";import{_ as n}from"./FSSlideGroup-DW4hLikk.js";import{_ as a}from"./FSFadeOut-DWMDF0ln.js";import{_ as F}from"./FSButton-CcbGG3Av.js";import{_ as s}from"./FSWindow-8Oc2Klkr.js";import{_ as d}from"./FSText-BSwaf2eJ.js";import{_ as S,a as m}from"./FSTab-CUvOKPJg.js";import{F as l}from"./FSCol-DWOHqMvw.js";import"./iframe-Bla3ysyI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./useSlots-Dc3WPIvm.js";import"./useColors-CvWdWTD-.js";import"./css-9ijL1Z7D.js";import"./useBreakpoints-C-_RovfE.js";import"./VSlideGroup-BDtNOgzf.js";import"./index-C7u_LPZA.js";import"./group-hH3s0td-.js";import"./VIcon-QyYTs4DH.js";import"./color-C8tM1JjY.js";import"./size-SHR7cyV3.js";import"./VSlideGroupItem-BguhmIME.js";import"./VInput-ykbSfnxz.js";import"./transition-B_sWmcWN.js";import"./density-Bkl6-puU.js";import"./FSTextField-CeUTI5zm.js";import"./FSBaseField-BSCN0f2M.js";import"./FSSpan-CIFcnJ1k.js";import"./useTextFonts-DFqoQwgg.js";import"./FSRow-BpQ6HypM.js";import"./useRules-B2xozqXz.js";import"./attrs-MHE5gvkP.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./VLabel-BX9n1WbK.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./intersectionObserver-jrYND8Ec.js";import"./anchor-HyqRjU46.js";import"./rounded-BXn8TchD.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DThSxL_X.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dm-oDpf6.js";import"./FSIcon-BDu9pm0c.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSRouterLink-BV1bG_Nk.js";import"./FSCard-DXDTY8wP.js";import"./VProgressCircular-BO2luBtg.js";import"./VWindowItem-0PoonHv3.js";import"./lazy-DLaO-BZs.js";import"./VBtn-COAJujYS.js";import"./border-DiVpHxB4.js";import"./elevation-DpnZQtOp.js";import"./variant-BMW8ohfq.js";import"./position-w9NNAjFt.js";import"./router-BMmDtuRO.js";import"./index-BXs9pQTN.js";import"./scopeId-BmINJOpA.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},go=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,go as __namedExportsOrder,fo as default};
