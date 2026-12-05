import{a as l,b as a}from"./properties-Bh9z9y1n.js";import{F as o}from"./FSTileList-DCKuReBA.js";import{F as d}from"./FSSimpleTileUI-DzVKBCEo.js";import{r as c}from"./iframe-NOOuIVJP.js";import{C as e}from"./useColors-C6HoPENk.js";import"./FSCol-DTvp4F8g.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSLoader-DzclIPYn.js";import"./color-DOKUdgvp.js";import"./elevation-BvLzn9hC.js";import"./FSFadeOut-DshEFHmU.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSRouterLink-DTf7F-eB.js";import"./FSText-CCa8W54v.js";import"./useSlots-CU67mdLL.js";import"./FSSpan-D97HOzGb.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./size-Ct91e7g0.js";import"./FSCard-GHn5GFDo.js";import"./FSRow-CSBPuudd.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DTDrPNIu.js";import"./index-BS_pflUw.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSSearchField-BGaEikK2.js";import"./FSTextField-yxpzpg68.js";import"./FSBaseField-BkOwd1uu.js";import"./useRules-D4-NOEXG.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./transition-CbLADWSe.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./density-Df1sjp5q.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cf2gz_yp.js";import"./props-CkbQL5BV.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-DE53om4w.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./VImg-cYISC_l7.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./FSTile-45hhgRqR.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./preload-helper-Dp1pzeXC.js";const ht={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},xt=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,xt as __namedExportsOrder,ht as default};
