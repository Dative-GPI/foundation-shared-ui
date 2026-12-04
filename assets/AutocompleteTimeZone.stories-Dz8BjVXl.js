import{F as m}from"./FSAutocompleteTimeZone-snKsLsYZ.js";import{F as l}from"./FSCol-BbYZQNrG.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CYJ-2Gpd.js";import"./FSSearchField-BpRDHPlC.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./FSSpan-5deBeXaD.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useColors-DVdtQ7FF.js";import"./FSButton-DWPN6ylZ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./anchor-CvqH9JUs.js";import"./rounded-ClCisKvx.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C-jEX435.js";import"./FSDialogMenu-AqlJfOA0.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./dialog-transition-C7HzX9Vd.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./filter-B9jCR8Cm.js";import"./FSChip-BCOKph1p.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAutocomplete-mXDoOABV.js";const Dt={title:"Shared/Components/Autocompletes/AutocompleteTimeZone",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null,value4:null}},render:e=>({components:{FSAutocompleteTimeZone:m,FSCol:l},props:Object.keys(e),setup(){return{...e}},template:`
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
