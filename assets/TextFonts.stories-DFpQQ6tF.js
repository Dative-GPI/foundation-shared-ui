import{s as F}from"./iframe-Bla3ysyI.js";import{_ as S}from"./FSAutocompleteField-CzKVfuih.js";import{F as c,a as x}from"./FSMarkdownField-Ke7IimzS.js";import{F as f}from"./FSSelectField-B73vbmPd.js";import{F as u}from"./FSTextField-CeUTI5zm.js";import{_ as T}from"./FSTextArea-Cn5rAkbk.js";import{F as w}from"./FSMarkdown-BpgWI-La.js";import{F as y}from"./FSLink-baRw4EcB.js";import{_ as b}from"./FSSpan-CIFcnJ1k.js";import{_ as k}from"./FSText-BSwaf2eJ.js";import{F as B}from"./FSCol-DWOHqMvw.js";import{u as M}from"./useBreakpoints-C-_RovfE.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-DptnknMd.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-Cbr__OGp.js";import"./FSCard-DXDTY8wP.js";import"./FSRow-BpQ6HypM.js";import"./css-9ijL1Z7D.js";import"./FSRouterLink-BV1bG_Nk.js";import"./useColors-CvWdWTD-.js";import"./VProgressCircular-BO2luBtg.js";import"./color-C8tM1JjY.js";import"./intersectionObserver-jrYND8Ec.js";import"./size-SHR7cyV3.js";import"./VDialog-CRwFBna5.js";import"./VOverlay-BVLGwn0y.js";import"./easing-DY7PVvcf.js";import"./anchor-HyqRjU46.js";import"./lazy-DLaO-BZs.js";import"./router-BMmDtuRO.js";import"./scopeId-BmINJOpA.js";import"./transition-B_sWmcWN.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-BZ_eh2pD.js";import"./VDefaultsProvider-DThSxL_X.js";import"./FSSlideGroup-DW4hLikk.js";import"./FSButtonNextIcon-CTLQhOZ7.js";import"./FSButton-CcbGG3Av.js";import"./FSIcon-BDu9pm0c.js";import"./VIcon-QyYTs4DH.js";import"./attrs-MHE5gvkP.js";import"./useSlots-Dc3WPIvm.js";import"./VSlideGroup-BDtNOgzf.js";import"./index-C7u_LPZA.js";import"./group-hH3s0td-.js";import"./VSlideGroupItem-BguhmIME.js";import"./FSToggleSet-jfL3jV7b.js";import"./FSWrapGroup-yol8n6RG.js";import"./VInput-ykbSfnxz.js";import"./density-Bkl6-puU.js";import"./FSBaseField-BSCN0f2M.js";import"./useRules-B2xozqXz.js";import"./FSCheckbox-DYwLJhHe.js";import"./VCheckboxBtn-Fu39OrFZ.js";import"./VSelectionControl-CSYycDU3.js";import"./index-BXs9pQTN.js";import"./VLabel-BX9n1WbK.js";import"./FSFadeOut-DWMDF0ln.js";import"./FSLoader-t2nLANo3.js";import"./elevation-DpnZQtOp.js";import"./FSRadio-IMR9TUCU.js";import"./useTextFonts-DFqoQwgg.js";import"./VSelect-Dip69I1T.js";import"./VTextField-s58IlufD.js";import"./VField-DFFziswe.js";import"./loader-DUj1pZwm.js";import"./VProgressLinear-Bn717WnV.js";import"./rounded-BXn8TchD.js";import"./index-Dm-oDpf6.js";import"./VList-BfRKI9Mh.js";import"./border-DiVpHxB4.js";import"./variant-BMW8ohfq.js";import"./VImg-DDoV2nby.js";import"./VMenu-CORnpgvo.js";import"./filter-BkWlqLKv.js";import"./FSMenu-BF5xV87u.js";F();const{expect:l}=__STORYBOOK_MODULE_TEST__,Qe={title:"Tests/TextFonts",tags:["!dev","!autodocs","!manifest"]},L=JSON.stringify({root:{children:[{children:[{detail:0,format:0,mode:"normal",style:"",text:"Lexical field",type:"text",version:1}],direction:"ltr",format:"",indent:0,type:"paragraph",version:1}],direction:"ltr",format:"",indent:0,type:"root",version:1}}),o={render:()=>({components:{FSAutocompleteField:S,FSCol:B,FSLexicalField:x,FSLink:y,FSMarkdown:w,FSMarkdownField:c,FSSelectField:f,FSSpan:b,FSText:k,FSTextArea:T,FSTextField:u},setup(){return{lexicalState:L,selectItems:[{id:"1",label:"Select option"}],autocompleteItems:[{id:"1",label:"Autocomplete option"}]}},template:`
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
