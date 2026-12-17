import e from"./FSIconField-C1j7tjw3.js";import{_ as n}from"./FSSlideGroup-DdW0G3s5.js";import{_ as a}from"./FSFadeOut-CmTR45D5.js";import{_ as F}from"./FSButton-DE2717xg.js";import{_ as s}from"./FSWindow-D2KWeF0u.js";import{_ as d}from"./FSText-jkujOz3O.js";import{_ as S,a as m}from"./FSTab-DW-rDMJV.js";import{F as l}from"./FSCol-TykoByYv.js";import"./iframe-CHdT1Dsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./useSlots-C9B7MCtF.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./FSSpan-DOgtGiXg.js";import"./useTextFonts-CWMYelCo.js";import"./FSRow-C4Mzg3R8.js";import"./useRules-BvobiXJL.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./FSIcon-CVpC2YIh.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./VWindowItem-zLCqYokc.js";import"./lazy-DjLRdmY-.js";import"./VBtn-fB5XO2VI.js";import"./border-dd7fQwHN.js";import"./elevation-CjaLGctB.js";import"./variant-CusdPm6l.js";import"./position-C1zCGCsn.js";import"./router-BJ_66DnL.js";import"./index-YDQUipiA.js";import"./scopeId-Bzd1ySwb.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
