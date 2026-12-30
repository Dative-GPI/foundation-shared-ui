import{s as F}from"./iframe-CkBeCRg1.js";import{_ as S}from"./FSAutocompleteField-C1RegpxZ.js";import{F as c,a as x}from"./FSMarkdownField-DCyrjk8j.js";import{F as f}from"./FSSelectField-gJMEDkBT.js";import{F as u}from"./FSTextField-Bvg3PDbf.js";import{_ as T}from"./FSTextArea-CuwNffP_.js";import{F as w}from"./FSMarkdown-D9ZkZcp3.js";import{F as y}from"./FSLink-CTrcBQCO.js";import{_ as b}from"./FSSpan-DBfiF-xO.js";import{_ as k}from"./FSText-CyKReT4f.js";import{F as B}from"./FSCol-DuxGvjN4.js";import{u as M}from"./useBreakpoints-BTX2vj2k.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BD719pDb.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-3J56CBo6.js";import"./FSCard-B4zJhfCb.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./FSRouterLink-CsvEWju6.js";import"./useColors-DXDGzb1e.js";import"./VProgressCircular-BU66BvjH.js";import"./color-Ct6aOhJY.js";import"./intersectionObserver-CbgPjvW6.js";import"./size-DKGPRplY.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./easing-DY7PVvcf.js";import"./anchor-CeiV1w57.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./transition-DIJeF4Y_.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-UweVePck.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSButton-DibsBrvU.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./attrs-MHE5gvkP.js";import"./useSlots-BabiXxuS.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./VInput-CStiaVpG.js";import"./density-CmXovJGs.js";import"./FSBaseField-CP8PArWt.js";import"./useRules-C3IZK6GJ.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./VLabel-fAt9ms3k.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./useTextFonts-JIGyrvfD.js";import"./VSelect-Dr2SkROj.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./rounded-5pa_Yr3u.js";import"./index-Dc-Krd6_.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./filter-DjJHCnPl.js";import"./FSMenu-DzEGrQ-T.js";F();const{expect:l}=__STORYBOOK_MODULE_TEST__,Qe={title:"Tests/TextFonts",tags:["!dev","!autodocs","!manifest"]},L=JSON.stringify({root:{children:[{children:[{detail:0,format:0,mode:"normal",style:"",text:"Lexical field",type:"text",version:1}],direction:"ltr",format:"",indent:0,type:"paragraph",version:1}],direction:"ltr",format:"",indent:0,type:"root",version:1}}),o={render:()=>({components:{FSAutocompleteField:S,FSCol:B,FSLexicalField:x,FSLink:y,FSMarkdown:w,FSMarkdownField:c,FSSelectField:f,FSSpan:b,FSText:k,FSTextArea:T,FSTextField:u},setup(){return{lexicalState:L,selectItems:[{id:"1",label:"Select option"}],autocompleteItems:[{id:"1",label:"Autocomplete option"}]}},template:`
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
