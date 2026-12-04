import{F as m}from"./FSAutocompleteTimeZone-Vxq6Ixjd.js";import{F as l}from"./FSCol-CbFaK-Y1.js";import"./iframe-B-aTjdgU.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-BJM9ZhGP.js";import"./FSSearchField-CFXJchDd.js";import"./FSTextField-CFF1H_s6.js";import"./FSBaseField-DTaVVJzy.js";import"./FSSpan-C0hD_rtU.js";import"./useBreakpoints-BUlwDCMl.js";import"./useSlots-BVnWFlln.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useColors-CjhsT2PJ.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./color-CmU1hPGL.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./attrs-MHE5gvkP.js";import"./useRules-JJhMymbD.js";import"./VTextField-C-txpP_I.js";import"./VField-Bf5xefs5.js";import"./index-DFnmWODV.js";import"./transition-6b1RHmDX.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./density-CdvoM63E.js";import"./loader-Da8VCqo0.js";import"./VProgressLinear-DhKv4yer.js";import"./anchor-CUFzslut.js";import"./rounded-Da_MCWre.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-X_8bFy3h.js";import"./FSDialogMenu-CeBFX0Jj.js";import"./VDialog-Dd0kOxsW.js";import"./VOverlay-m43Qd8Ie.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./dialog-transition-CgoHC2GQ.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./VSlideGroup-D1WRucuF.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSToggleSet-B68Ec1jE.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSCheckbox-DFocgNdJ.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./index-CE-Aj58t.js";import"./FSFadeOut-DnPgUn2-.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./FSRadio-IcRjWxeR.js";import"./VSelect-B-5DYDBN.js";import"./VList-BmS6QnvY.js";import"./border-DxaGyx2f.js";import"./variant-BIa0M5zm.js";import"./VImg-PXy5QiD8.js";import"./VDivider-DuSw4jFg.js";import"./VMenu-Dvtg1ILC.js";import"./filter-WQ6XVx5a.js";import"./FSChip-iwM-4Nnr.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAutocomplete-DBKbUIjB.js";const Dt={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null,value4:null}},render:e=>({components:{FSAutocompleteTimeZone:m,FSCol:l},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSAutocompleteTimeZone
        label="TimeZone"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>`})},ft=["Variations"];var o,r,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null,
      value4: null
    }
  },
  render: (args) => ({
    components: { FSAutocompleteTimeZone, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAutocompleteTimeZone
        label="TimeZone"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTimeZone
        label="TimeZone with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>\`
  })
}`,...(i=(r=t.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{t as Variations,ft as __namedExportsOrder,Dt as default};
