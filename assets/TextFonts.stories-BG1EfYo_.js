import{s as F}from"./iframe-DE0PSNpF.js";import{_ as S}from"./FSAutocompleteField-CJ3VHD_J.js";import{F as c,a as x}from"./FSMarkdownField-B1YQWoTK.js";import{F as f}from"./FSSelectField-DUf-nPuu.js";import{F as u}from"./FSTextField-CCN-qLav.js";import{_ as T}from"./FSTextArea-npzXBn52.js";import{F as w}from"./FSMarkdown-CKqF41Ca.js";import{F as y}from"./FSLink-D-Qktlf_.js";import{_ as b}from"./FSSpan-Dc3tA2yx.js";import{_ as k}from"./FSText-BHJjQfdE.js";import{F as B}from"./FSCol-SFln5q6S.js";import{u as M}from"./useBreakpoints-C6_F8sBy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-I55_4ZuF.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-u6fEl1Ug.js";import"./FSCard-DTGX-Qok.js";import"./FSRow-4-fufKzE.js";import"./css-Vx_gdQ6_.js";import"./FSRouterLink-peYKLZ9L.js";import"./useColors-Fl1lmcuN.js";import"./VProgressCircular-CfHOzanm.js";import"./color-CSCN9iko.js";import"./intersectionObserver-DXovxQU9.js";import"./size-_Zvqg3hZ.js";import"./VDialog-BPRIqT-e.js";import"./VOverlay-CcFeu1Q3.js";import"./easing-DY7PVvcf.js";import"./anchor-BSGtnJlr.js";import"./lazy-Bde-i1Y5.js";import"./router-DYlWxc7o.js";import"./scopeId-BYkTf7IS.js";import"./transition-CCN_XYGc.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-PBeQc2dR.js";import"./VDefaultsProvider-CU2E4UAU.js";import"./FSSlideGroup-BJBIZ8Qy.js";import"./FSButtonNextIcon-RW3dzcGt.js";import"./FSButton-C8y4Fd45.js";import"./FSIcon-D691SAmY.js";import"./VIcon-BtfoQ3Lm.js";import"./attrs-MHE5gvkP.js";import"./useSlots-8z78zF_U.js";import"./VSlideGroup-steRAFu2.js";import"./index-MUeCrDeF.js";import"./group-MUhr319V.js";import"./VSlideGroupItem-CNNGemtt.js";import"./FSToggleSet-AH5_TPDK.js";import"./FSWrapGroup-Cz9PA8a1.js";import"./VInput-BsWhr38M.js";import"./density-D8tUBPLx.js";import"./FSBaseField-C0jsUpQy.js";import"./useRules-BZhNjTTp.js";import"./FSCheckbox-D7zG8xv_.js";import"./VCheckboxBtn-BIgCmpN8.js";import"./VSelectionControl-B7e4C8Ih.js";import"./index-DQCVmCfB.js";import"./VLabel-B2mtnjlP.js";import"./FSFadeOut-DWZAwtgT.js";import"./FSLoader-oD3FVGdl.js";import"./elevation-DGIbz1Az.js";import"./FSRadio-B_PkJHwQ.js";import"./useTextFonts-UiDDq2-4.js";import"./VSelect-uoFXS5JY.js";import"./VTextField-B2EGZlaI.js";import"./VField-B7J62Tqd.js";import"./loader-aoK7dGbT.js";import"./VProgressLinear-Bu19yu2l.js";import"./location-BbSjO5nV.js";import"./rounded-DdyJDo-i.js";import"./index-BgljU0R7.js";import"./VList-BzuzIay3.js";import"./border-p01P-H_n.js";import"./variant-8ww4ZRAC.js";import"./VImg-D_d_1EC7.js";import"./VMenu-BeNx_Y0H.js";import"./filter-DjxJzCZx.js";import"./FSMenu-CVtC-E_d.js";F();const{expect:l}=__STORYBOOK_MODULE_TEST__,We={title:"Tests/TextFonts",tags:["!dev","!autodocs","!manifest"]},L=JSON.stringify({root:{children:[{children:[{detail:0,format:0,mode:"normal",style:"",text:"Lexical field",type:"text",version:1}],direction:"ltr",format:"",indent:0,type:"paragraph",version:1}],direction:"ltr",format:"",indent:0,type:"root",version:1}}),o={render:()=>({components:{FSAutocompleteField:S,FSCol:B,FSLexicalField:x,FSLink:y,FSMarkdown:w,FSMarkdownField:c,FSSelectField:f,FSSpan:b,FSText:k,FSTextArea:T,FSTextField:u},setup(){return{lexicalState:L,selectItems:[{id:"1",label:"Select option"}],autocompleteItems:[{id:"1",label:"Autocomplete option"}]}},template:`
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
