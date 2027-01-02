import e from"./FSIconField-Cz7hnsUf.js";import{_ as n}from"./FSSlideGroup-CfcnLteQ.js";import{_ as a}from"./FSFadeOut-B8tReZZ5.js";import{_ as F}from"./FSButton-2XzYpCLq.js";import{_ as s}from"./FSWindow-DwfGz6tJ.js";import{_ as d}from"./FSText-DdvOEDfn.js";import{_ as S,a as m}from"./FSTab-JG-CwxZY.js";import{F as l}from"./FSCol-8MuK0pJp.js";import"./iframe-BZsqeLBb.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-K__3RLqY.js";import"./FSWrapGroup-N-tzfFVs.js";import"./useSlots-DHV7VP0K.js";import"./useColors-DeJ_VLVt.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VIcon-Ca1xMDHy.js";import"./color-BCnpn5Lp.js";import"./size-CEsXzqhL.js";import"./VSlideGroupItem-B71HIYuE.js";import"./VInput-BjY9aN0e.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./FSSpan-DTzyEGSz.js";import"./useTextFonts-BkQTNUH_.js";import"./FSRow-vPS4VLa_.js";import"./useRules-plm0XYDq.js";import"./attrs-MHE5gvkP.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./intersectionObserver-jHE1q2RO.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./FSIcon-DWZ01_in.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./VWindowItem-DlfXKA8X.js";import"./lazy-D8nbuEIK.js";import"./VBtn-USpZVull.js";import"./border-BlNtXuF2.js";import"./elevation-Bw2bGvmO.js";import"./variant-C0drAuqY.js";import"./position-ot15ofnr.js";import"./router-B8xzW6ez.js";import"./index-vtpbm-lE.js";import"./scopeId-i-ue5r_r.js";const go={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},Wo=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,Wo as __namedExportsOrder,go as default};
