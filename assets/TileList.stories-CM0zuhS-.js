import{a as l,b as a}from"./properties-Qw-O9fbT.js";import{F as o}from"./FSTileList-pxsNlb3T.js";import{F as d}from"./FSSimpleTileUI-DRP-RMHT.js";import{r as c}from"./iframe-BWkz3moe.js";import{C as e}from"./useColors-BZLP6eyM.js";import"./FSCol-DNgwMTem.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./FSLoader-Cj_cPNHi.js";import"./color-DNw7zZea.js";import"./elevation-BXbr4dMt.js";import"./FSFadeOut-wvefsOxF.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSRouterLink-BKlGeId2.js";import"./FSText-C8cGhKZA.js";import"./useSlots-fY0k5LI2.js";import"./FSSpan-DNuaPEmR.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./size-MudPYcKk.js";import"./FSCard-x9TF_mlB.js";import"./FSRow-BVT90Aq6.js";import"./VProgressCircular-7Xm89zxN.js";import"./intersectionObserver-C_gYZRgl.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSSearchField-0fyPEmfD.js";import"./FSTextField-Bu7t3PY8.js";import"./FSBaseField-N7mV4Iut.js";import"./useRules-CQH34zgf.js";import"./VTextField-DuQim-hk.js";import"./VField-QqBXE1kS.js";import"./transition-Du38m7OC.js";import"./VLabel-DM1p1dGO.js";import"./VInput-CQOh_CcD.js";import"./density-D00MT1Gd.js";import"./loader-9F1vTXhP.js";import"./VProgressLinear-D9aOv36K.js";import"./anchor-BGOO4Sn4.js";import"./rounded-E0l9Ck73.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bd-Te2RF.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-C85mNiai.js";import"./FSImage-DoGK3GMn.js";import"./FSImageUI-D4q3SFyX.js";import"./VImg-l5EkgzGt.js";import"./useImages-Cx518tZx.js";import"./composableFactory-TiGgp6mQ.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BQ7PJ087.js";import"./FSTile-C7QRE12D.js";import"./FSCheckbox-K534x01d.js";import"./VCheckboxBtn-CKT2KWPV.js";import"./VSelectionControl-DqnJhW3A.js";import"./index-ChQ5F09q.js";import"./preload-helper-Dp1pzeXC.js";const vt={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},ht=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTileList },
    setup() {
      const selectedIds = ref<string[]>([]);

      const getTileProps = (item: any) => ({
        leftColor: item.id === "1" ? ColorEnum.Error : null,
        bottomColor: item.id === "3" ? ColorEnum.Primary : null,
      });
      return { args, selectedIds, getTileProps };
    },
    template: \`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      \`,
  }),
  args: {
    items: [
      {
        id: "1",
        imageId: "1",
        label: "Test 1"
      },
      {
        id: "2",
        imageId: "2",
        label: "Test 2"
      },
      {
        id: "3",
        icon: "mdi-account",
        label: "Test 3",
        code: "Code 3"
      },
      {
        id: "4",
        label: "Test 4"
      },
    ],
    searchable: true,
    selectable: true,
  },
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,ht as __namedExportsOrder,vt as default};
