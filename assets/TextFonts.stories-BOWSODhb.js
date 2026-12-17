import{s as F}from"./iframe-B4pK-IKK.js";import{_ as S}from"./FSAutocompleteField-DHmHUxqt.js";import{F as c,a as x}from"./FSMarkdownField-y2H0Vu9V.js";import{F as f}from"./FSSelectField-W2QKME_e.js";import{F as u}from"./FSTextField-giR4Iv0n.js";import{_ as T}from"./FSTextArea-B9hNqSCg.js";import{F as w}from"./FSMarkdown-CNeAsSZ1.js";import{F as y}from"./FSLink-BG2sk0AC.js";import{_ as b}from"./FSSpan-D__xtPXl.js";import{_ as k}from"./FSText-BKQzWpfn.js";import{F as B}from"./FSCol-BoTXoxNu.js";import{u as M}from"./useBreakpoints-CU-rq_Bp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-zar1YX7l.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-DtrwfbN6.js";import"./FSCard-Drjh_a42.js";import"./FSRow-DNH4slfy.js";import"./css-DJb9Hz50.js";import"./FSRouterLink-MniU8QuP.js";import"./useColors-mqfpXsmO.js";import"./VProgressCircular-Zho1nol-.js";import"./color-CYSonI7u.js";import"./intersectionObserver-DzKo3Atn.js";import"./size-BlSHxfGZ.js";import"./VDialog-B3Kot8Bm.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./anchor-B_aSHcVB.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./transition-ioqhlhLR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./VDefaultsProvider-D_tJYghF.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./attrs-MHE5gvkP.js";import"./useSlots-_vXim9Ks.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSToggleSet-DUkpoVJK.js";import"./FSWrapGroup-DXjpPo5S.js";import"./VInput-ACMQU6yY.js";import"./density-BAC7rnVs.js";import"./FSBaseField-Cjj2sVJl.js";import"./useRules-7d5QhEFm.js";import"./FSCheckbox-CmqEcEG-.js";import"./VCheckboxBtn-ShPWscRP.js";import"./VSelectionControl-CaqPOOoy.js";import"./index-DSoKD-cV.js";import"./VLabel-DmK8_2Sf.js";import"./FSFadeOut-_MH2rMvq.js";import"./FSLoader-BLGLkYtk.js";import"./elevation-CNhtlUtL.js";import"./FSRadio-BFMFyEWo.js";import"./useTextFonts-yUQu_fel.js";import"./VSelect-oM4U-foj.js";import"./VTextField-CqCcaAVf.js";import"./VField-Bhtp1Hqd.js";import"./loader-AzfzDzS0.js";import"./VProgressLinear-belKh7j7.js";import"./rounded-yrQoEyeS.js";import"./index-Dgu8HksN.js";import"./VList-CQFztBze.js";import"./border-CHPbctqB.js";import"./variant-_Qgg_40W.js";import"./VImg-DtLkQOZW.js";import"./VMenu-DPx82jNy.js";import"./filter-B4kWj1eq.js";import"./FSMenu-BBeRmMtO.js";F();const{expect:l}=__STORYBOOK_MODULE_TEST__,Qe={title:"Tests/TextFonts",tags:["!dev","!autodocs","!manifest"]},L=JSON.stringify({root:{children:[{children:[{detail:0,format:0,mode:"normal",style:"",text:"Lexical field",type:"text",version:1}],direction:"ltr",format:"",indent:0,type:"paragraph",version:1}],direction:"ltr",format:"",indent:0,type:"root",version:1}}),o={render:()=>({components:{FSAutocompleteField:S,FSCol:B,FSLexicalField:x,FSLink:y,FSMarkdown:w,FSMarkdownField:c,FSSelectField:f,FSSpan:b,FSText:k,FSTextArea:T,FSTextField:u},setup(){return{lexicalState:L,selectItems:[{id:"1",label:"Select option"}],autocompleteItems:[{id:"1",label:"Autocomplete option"}]}},template:`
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
      </FSCol>`}),play:async({canvas:e})=>{const i=M().fontStyles.value,n=async t=>(await e.findAllByDisplayValue(t))[0],d=[["FSText",await e.findByText("Text")],["FSSpan",await e.findByText("Span")],["FSLink",await e.findByRole("link",{name:"Link"})],["FSMarkdown",await e.findByText("Markdown")],["FSTextField",await e.findByDisplayValue("Text field")],["FSTextArea",await n("Text area")],["FSSelectField",await e.findByText("Select option")],["FSAutocompleteField",await e.findByText("Autocomplete option")],["FSMarkdownField",await n("Markdown field")],["FSLexicalField",await e.findByText("Lexical field")]];for(const[t,s]of d){const a=getComputedStyle(s);await l(a.fontSize,t).toBe(i["--fs-font-body-font-size"]),await l(a.lineHeight,t).toBe(i["--fs-font-body-line-height"]),await l(a.letterSpacing,t).toBe(i["--fs-font-body-letter-spacing"])}}},We=["BodyFont"];var r,p,m;o.parameters={...o.parameters,docs:{...(r=o.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(p=o.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};export{o as BodyFont,We as __namedExportsOrder,Qe as default};
