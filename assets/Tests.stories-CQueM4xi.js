import e from"./FSIconField-CJsg_urY.js";import{_ as n}from"./FSSlideGroup-B7spHzLT.js";import{_ as a}from"./FSFadeOut-Dpe-S69L.js";import{F}from"./FSButton-B20F41Dg.js";import{_ as s}from"./FSWindow-C3UNutKu.js";import{F as d}from"./FSText-ByvVNocT.js";import{_ as S,a as m}from"./FSTab-BIRk3Msf.js";import{F as l}from"./FSCol-D0cfG9wp.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./useSlots-q4jxVzfx.js";import"./useColors-B7w7mNm3.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./VInput-C4uvAjLJ.js";import"./transition-CmB_j7Dq.js";import"./density-BkucZmPB.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./FSSpan-CZVQP_Q4.js";import"./FSRow-DTqjarAx.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./VLabel-oNnt0eYQ.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./intersectionObserver-3urkT1sl.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CuNRufVb.js";import"./FSIcon-BJ6xlTRl.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./VWindowItem-CKztsDip.js";import"./lazy-dbb2aW4f.js";import"./VBtn-DczEtC81.js";import"./border-cN0-EFWs.js";import"./elevation-DRkgCbs_.js";import"./variant-D_kav9zF.js";import"./position-BvKAk2lv.js";import"./router-DDH90FhI.js";import"./index-V1uoEC5M.js";import"./scopeId-BvjwtmQS.js";const To={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
    `})},_o=["Variations"];var r,i,p;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(p=(i=o.parameters)==null?void 0:i.docs)==null?void 0:p.source}}};export{o as Variations,_o as __namedExportsOrder,To as default};
