import{a as l,b as a}from"./properties-BMq2UD_t.js";import{F as o}from"./FSTileList-B6BbxIh8.js";import{F as d}from"./FSSimpleTileUI-CKW8K2GC.js";import{r as c}from"./iframe-CHdT1Dsh.js";import{C as e}from"./useColors-DcO9tLdB.js";import"./FSCol-TykoByYv.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSLoader-DV8SqFEO.js";import"./color-DRFkTEW5.js";import"./elevation-CjaLGctB.js";import"./FSFadeOut-CmTR45D5.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSText-jkujOz3O.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSSpan-DOgtGiXg.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./size-BDsGud4c.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-Bczqj_ge.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./VImg-yNZvnhdu.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSTile-DvZdVBom.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./preload-helper-Dp1pzeXC.js";const xt={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},Dt=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,Dt as __namedExportsOrder,xt as default};
