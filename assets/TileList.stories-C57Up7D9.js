import{a as l,b as a}from"./properties-BMq2UD_t.js";import{F as o}from"./FSTileList-DufEzqaF.js";import{F as d}from"./FSSimpleTileUI-Crx4OFQT.js";import{r as c}from"./iframe-BZsqeLBb.js";import{C as e}from"./useColors-DeJ_VLVt.js";import"./FSCol-8MuK0pJp.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSLoader-BpOhitlN.js";import"./color-BCnpn5Lp.js";import"./elevation-Bw2bGvmO.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSText-DdvOEDfn.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSSpan-DTzyEGSz.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./size-CEsXzqhL.js";import"./FSCard-CncrDUIk.js";import"./FSRow-vPS4VLa_.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./VInput-BjY9aN0e.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./lists-Dmp0D7yf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./FSIconCard-BCYeGhEa.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./VImg-BIJCW5vd.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSTile-CrSdrGDx.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./preload-helper-Dp1pzeXC.js";const _t={title:"Shared/Components/Lists/TileList",component:o,tags:["autodocs"],argTypes:{...a([d],o),...l(o)}},t={render:n=>({components:{FSTileList:o},setup(){const s=c([]);return{args:n,selectedIds:s,getTileProps:r=>({leftColor:r.id==="1"?e.Error:null,bottomColor:r.id==="3"?e.Primary:null})}},template:`
      <FSTileList
        v-bind="args"
        v-model="selectedIds"
        :tileProps="getTileProps"
      />
      `}),args:{items:[{id:"1",imageId:"1",label:"Test 1"},{id:"2",imageId:"2",label:"Test 2"},{id:"3",icon:"mdi-account",label:"Test 3",code:"Code 3"},{id:"4",label:"Test 4"}],searchable:!0,selectable:!0}},At=["Default"];var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as Default,At as __namedExportsOrder,_t as default};
