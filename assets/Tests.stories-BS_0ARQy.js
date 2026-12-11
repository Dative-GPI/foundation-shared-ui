import e from"./FSIconField-SHgkqYYG.js";import{_ as n}from"./FSSlideGroup-DmwH1h3C.js";import{_ as a}from"./FSFadeOut-B8XsoSHY.js";import{_ as F}from"./FSButton-DTKiSQgP.js";import{_ as s}from"./FSWindow-DL4Rn4Zs.js";import{_ as d}from"./FSText-MVCHgY9z.js";import{_ as S,a as m}from"./FSTab-WWU-GZtE.js";import{F as l}from"./FSCol-DmvFj65y.js";import"./iframe-DYrOfB0-.js";import"./preload-helper-Dp1pzeXC.js";import"./FSToggleSet-00Jtmav4.js";import"./FSWrapGroup-BZZ-PWLQ.js";import"./useSlots-rzjKwVv1.js";import"./useColors-Da6DB1f5.js";import"./css-DgSz3KQb.js";import"./useBreakpoints-By5wChpW.js";import"./VSlideGroup-CKm7I6_N.js";import"./index-BZmU3gUN.js";import"./group-Cjp5G90B.js";import"./VIcon-By5JXaO3.js";import"./color-CDLOe4ns.js";import"./size-CwVR4NAN.js";import"./VSlideGroupItem-7n3N_k3E.js";import"./VInput-B-4dh-n6.js";import"./transition-BBC3DTGV.js";import"./density-B5-Jnt1p.js";import"./FSTextField-Dw2lc1iA.js";import"./FSBaseField-DMMkpiF2.js";import"./FSSpan-De6pWvYa.js";import"./FSRow-CngEgrH8.js";import"./useRules-CeVomHsU.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BIkipThq.js";import"./VField-DTR-bNrv.js";import"./VLabel-Dz5LA2CW.js";import"./loader-C-9sQSV1.js";import"./VProgressLinear-ClKDgd-T.js";import"./intersectionObserver-DA1T39dV.js";import"./anchor-CohdFJn6.js";import"./rounded-CH54MlZ8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B55PBrFR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BAgk6rcu.js";import"./FSIcon-DBU9YXSn.js";import"./FSButtonNextIcon-Dc0ssEQN.js";import"./FSRouterLink-UhHVjO7M.js";import"./FSCard-2vAhYZlM.js";import"./VProgressCircular-B-ztZj6o.js";import"./VWindowItem-C6IS1nWr.js";import"./lazy-B1THSnbk.js";import"./VBtn-DRvZMiqM.js";import"./border-BdGu89EY.js";import"./elevation-DyyD9Et5.js";import"./variant-DJNjMTiY.js";import"./position-sziRq5Dg.js";import"./router-J_LcR9uA.js";import"./index-Qb3EliSM.js";import"./scopeId-CYpU7zqZ.js";const bo={title:"Shared/Components/Tests",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{tab1:0,tab2:0}},render:t=>({components:{FSTabs:m,FSTab:S,FSText:d,FSWindow:s,FSCol:l,FSFadeOut:a,FSSlideGroup:n,FSButton:F,FSIconField:e},props:Object.keys(t),setup(){return{...t}},template:`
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
