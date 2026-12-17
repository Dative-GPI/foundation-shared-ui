import{s as F}from"./iframe-CHdT1Dsh.js";import{_ as S}from"./FSAutocompleteField-X1icxEVX.js";import{F as c,a as x}from"./FSMarkdownField-Dg9eVrCl.js";import{F as f}from"./FSSelectField-BOh6OSVh.js";import{F as u}from"./FSTextField-BMT2L2o3.js";import{_ as T}from"./FSTextArea-BhfiyfSx.js";import{F as w}from"./FSMarkdown-DNzVITCI.js";import{F as y}from"./FSLink-EkjNbyop.js";import{_ as b}from"./FSSpan-DOgtGiXg.js";import{_ as k}from"./FSText-jkujOz3O.js";import{F as B}from"./FSCol-TykoByYv.js";import{u as M}from"./useBreakpoints-DPNULOQ8.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BqmCCG5j.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./FSRouterLink-5wM8jwoh.js";import"./useColors-DcO9tLdB.js";import"./VProgressCircular-Dg1_B1gU.js";import"./color-DRFkTEW5.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./size-BDsGud4c.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./attrs-MHE5gvkP.js";import"./useSlots-C9B7MCtF.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./VInput-mSPIOScr.js";import"./density-nJawhpsL.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./VLabel-Cv-ZJtce.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./elevation-CjaLGctB.js";import"./FSRadio-EnvGNsmy.js";import"./useTextFonts-CWMYelCo.js";import"./VSelect-BpH0aFN0.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./rounded-CgkkBhiK.js";import"./index-BK0plS3N.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./filter-sc8W92y7.js";import"./FSMenu-B840i9KW.js";import"./vuetify-CTP8_15k.js";F();const{expect:l}=__STORYBOOK_MODULE_TEST__,We={title:"Tests/TextFonts",tags:["!dev","!autodocs","!manifest"]},L=JSON.stringify({root:{children:[{children:[{detail:0,format:0,mode:"normal",style:"",text:"Lexical field",type:"text",version:1}],direction:"ltr",format:"",indent:0,type:"paragraph",version:1}],direction:"ltr",format:"",indent:0,type:"root",version:1}}),o={render:()=>({components:{FSAutocompleteField:S,FSCol:B,FSLexicalField:x,FSLink:y,FSMarkdown:w,FSMarkdownField:c,FSSelectField:f,FSSpan:b,FSText:k,FSTextArea:T,FSTextField:u},setup(){return{lexicalState:L,selectItems:[{id:"1",label:"Select option"}],autocompleteItems:[{id:"1",label:"Autocomplete option"}]}},template:`
      <FSCol gap="16px">
        <FSText label="Text" />
        <FSSpan label="Span" />
        <FSLink label="Link" href="https://dative-gpi.com" />
        <FSMarkdown content="Markdown" />
        <FSTextField label="Text field label" modelValue="Text field" />
        <FSTextArea label="Text area label" modelValue="Text area" />
        <FSSelectField label="Select field label" :items="selectItems" modelValue="1" />
        <FSAutocompleteField label="Autocomplete field label" :items="autocompleteItems" modelValue="1" />
        <FSMarkdownField label="Markdown field label" modelValue="Markdown field" />
        <FSLexicalField label="Lexical field label" :modelValue="lexicalState" />
      </FSCol>`}),play:async({canvas:e})=>{const i=M().fontStyles.value,n=async t=>(await e.findAllByDisplayValue(t))[0],d=[["FSText",await e.findByText("Text")],["FSSpan",await e.findByText("Span")],["FSLink",await e.findByRole("link",{name:"Link"})],["FSMarkdown",await e.findByText("Markdown")],["FSTextField",await e.findByDisplayValue("Text field")],["FSTextArea",await n("Text area")],["FSSelectField",await e.findByText("Select option")],["FSAutocompleteField",await e.findByText("Autocomplete option")],["FSMarkdownField",await n("Markdown field")],["FSLexicalField",await e.findByText("Lexical field")]];for(const[t,s]of d){const a=getComputedStyle(s);await l(a.fontSize,t).toBe(i["--fs-font-body-font-size"]),await l(a.lineHeight,t).toBe(i["--fs-font-body-line-height"]),await l(a.letterSpacing,t).toBe(i["--fs-font-body-letter-spacing"])}}},Xe=["BodyFont"];var r,p,m;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => ({
    components: { FSAutocompleteField, FSCol, FSLexicalField, FSLink, FSMarkdown, FSMarkdownField, FSSelectField, FSSpan, FSText, FSTextArea, FSTextField },
    setup() {
      return { lexicalState, selectItems: [{ id: "1", label: "Select option" }], autocompleteItems: [{ id: "1", label: "Autocomplete option" }] };
    },
    template: \`
      <FSCol gap="16px">
        <FSText label="Text" />
        <FSSpan label="Span" />
        <FSLink label="Link" href="https://dative-gpi.com" />
        <FSMarkdown content="Markdown" />
        <FSTextField label="Text field label" modelValue="Text field" />
        <FSTextArea label="Text area label" modelValue="Text area" />
        <FSSelectField label="Select field label" :items="selectItems" modelValue="1" />
        <FSAutocompleteField label="Autocomplete field label" :items="autocompleteItems" modelValue="1" />
        <FSMarkdownField label="Markdown field label" modelValue="Markdown field" />
        <FSLexicalField label="Lexical field label" :modelValue="lexicalState" />
      </FSCol>\`
  }),
  play: async ({ canvas }) => {
    const sizes: Record<string, string> = useBreakpoints().fontStyles.value;
    // Un v-textarea double son champ d'un second, caché, qui porte la même valeur : le premier est le vrai.
    const textarea = async (value: string) => (await canvas.findAllByDisplayValue(value))[0];
    const texts: [string, HTMLElement][] = [
      ["FSText", await canvas.findByText("Text")],
      ["FSSpan", await canvas.findByText("Span")],
      ["FSLink", await canvas.findByRole("link", { name: "Link" })],
      ["FSMarkdown", await canvas.findByText("Markdown")],
      ["FSTextField", await canvas.findByDisplayValue("Text field")],
      ["FSTextArea", await textarea("Text area")],
      ["FSSelectField", await canvas.findByText("Select option")],
      ["FSAutocompleteField", await canvas.findByText("Autocomplete option")],
      ["FSMarkdownField", await textarea("Markdown field")],
      ["FSLexicalField", await canvas.findByText("Lexical field")]
    ];
    for (const [component, text] of texts) {
      const style = getComputedStyle(text);
      await expect(style.fontSize, component).toBe(sizes["--fs-font-body-font-size"]);
      await expect(style.lineHeight, component).toBe(sizes["--fs-font-body-line-height"]);
      await expect(style.letterSpacing, component).toBe(sizes["--fs-font-body-letter-spacing"]);
    }
  }
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{o as BodyFont,Xe as __namedExportsOrder,We as default};
