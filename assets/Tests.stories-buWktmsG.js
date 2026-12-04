import e from"./FSIconField-DJy5qj9X.js";import{_ as n}from"./FSSlideGroup-B6XnrSPm.js";import{_ as a}from"./FSFadeOut-DnPgUn2-.js";import{F}from"./FSButton-CnMC0QuD.js";import{_ as s}from"./FSWindow-DYNkX4k8.js";import{F as d}from"./FSText-C9yQxUsL.js";import{_ as S,a as m}from"./FSTab-hfCRFBza.js";import{F as l}from"./FSCol-CbFaK-Y1.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./useSlots-BVnWFlln.js";import"./useColors-CjhsT2PJ.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./VInput-D4_Ml9uG.js";import"./transition-6b1RHmDX.js";import"./density-CdvoM63E.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSpan-C0hD_rtU.js";import"./FSRow-CA_gLnG8.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./VLabel-B-9cqiXH.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./intersectionObserver-DeAXVn_K.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./FSIcon-kYxhQpBa.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./VWindowItem-DReSIsIx.js";import"./lazy-Ba4sW-ox.js";import"./VBtn-lhwc0ATv.js";import"./border-DxaGyx2f.js";import"./elevation-CvGBrAyr.js";import"./variant-BIa0M5zm.js";import"./position-0YWoewom.js";import"./router-4VCx4_Ap.js";import"./index-CE-Aj58t.js";import"./scopeId-yDI1GnDA.js";const _o={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
