import e from"./FSIconField-1dd-fqiE.js";import{_ as n}from"./FSSlideGroup-CfR2b6Zk.js";import{_ as a}from"./FSFadeOut-YGyWmHQL.js";import{_ as F}from"./FSButton-CYG9BlzJ.js";import{_ as s}from"./FSWindow-B5CuLGLB.js";import{_ as d}from"./FSText-al-eTlJz.js";import{_ as S,a as m}from"./FSTab-C3QMHIjL.js";import{F as l}from"./FSCol-C6hAAl5_.js";import"./iframe-CBSP965r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-LhM5myRm.js";import"./FSWrapGroup-DAG8KBSw.js";import"./useSlots-CoufHin3.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./useBreakpoints-5qf3p28L.js";import"./VSlideGroup-BHwcKWNJ.js";import"./index-DMtYqd5e.js";import"./group-CgvxjNTS.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./VInput-BVzWMLQy.js";import"./transition-DHheypKH.js";import"./density-2fyjpbgA.js";import"./FSTextField-bvyGMNxG.js";import"./FSBaseField-iElY2A4s.js";import"./FSSpan-YX63x6Ec.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSRow-BKKDkAVt.js";import"./useRules-DHEvbS3S.js";import"./attrs-MHE5gvkP.js";import"./VTextField-NL2NxOef.js";import"./VField-BmagWA9R.js";import"./VLabel-BOd7wQti.js";import"./loader-6RlyesZp.js";import"./VProgressLinear-CtWTcz5x.js";import"./intersectionObserver-C9Rszfpe.js";import"./anchor-CcvQLfZ_.js";import"./rounded-CvjzUscB.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BJhUJ9cQ.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CtBmc7AS.js";import"./FSIcon-BX4CHYfq.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSRouterLink-BSvu3ADS.js";import"./FSCard-Du7tz7Zp.js";import"./VProgressCircular-PvWtt3gy.js";import"./VWindowItem-MyQyoZA0.js";import"./lazy-BJeLx-0v.js";import"./VBtn-B1elGo8u.js";import"./border-Dy1r9YLN.js";import"./elevation-DcLv3nwd.js";import"./variant-DDZTu_MN.js";import"./position-DsqrBImv.js";import"./router-Bz2Ev0be.js";import"./index-ALzfwDaQ.js";import"./scopeId-DtteNiQB.js";const fo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
