import{a as l,b as a}from"./properties-BMq2UD_t.js";import{F as o}from"./FSTileList-TCh0Nv9N.js";import{F as d}from"./FSSimpleTileUI-DRE_RSwe.js";import{r as c}from"./iframe-CKilQI4c.js";import{C as e}from"./useColors-CFEi0U2U.js";import"./FSCol-CZSh5uzs.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./FSLoader-CmsDb6Yu.js";import"./color-BRfzNRlU.js";import"./elevation-C_WM1T65.js";import"./FSFadeOut-BJF8IKUS.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSText-CIoynTuL.js";import"./useSlots-D1QMvMfv.js";import"./FSSpan-Cua4FIjD.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./size-DO0hS7yA.js";import"./FSCard-CRAiuq5y.js";import"./FSRow-DCBHNBHG.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DBM_t-_x.js";import"./index-BRZHt_Jf.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSSearchField-BXyyynRy.js";import"./FSTextField-DILkgZzN.js";import"./FSBaseField-yFApXu8A.js";import"./useRules-D-fbIG61.js";import"./VInput-DvrF___V.js";import"./transition-BdvIprwd.js";import"./density-D8Fs-fK0.js";import"./VTextField-CB5JHa9M.js";import"./VField-ClflXIo4.js";import"./VLabel-v9l0qirZ.js";import"./loader-Cx06MQxb.js";import"./VProgressLinear-A6G2TM2s.js";import"./anchor-iU8-btvJ.js";import"./rounded-BtzQ90Ch.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./forwardRefs-C-GTDzx5.js";import"./index-gWD5sSY8.js";import"./props-CkbQL5BV.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-BFUT9PLU.js";import"./FSImage-RVek8DBS.js";import"./FSImageUI-DnGkkkGK.js";import"./VImg-Bt9np9iF.js";import"./useImages-CeKglbxY.js";import"./composableFactory-DcW84YF-.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BRw5j_yO.js";import"./FSTile-BJi2-CmR.js";import"./FSCheckbox-DYsg6zRO.js";import"./VCheckboxBtn-BlkKqAR1.js";import"./VSelectionControl-Ba5n-nUf.js";import"./index-C9d3CDR-.js";import"./preload-helper-Dp1pzeXC.js";const ht={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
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
