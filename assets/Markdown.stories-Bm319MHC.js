import{a as p}from"./properties-BMq2UD_t.js";import{F as t}from"./FSMarkdown-DNzVITCI.js";import"./iframe-CHdT1Dsh.js";import"./preload-helper-Dp1pzeXC.js";import"./useColors-DcO9tLdB.js";import"./useTextFonts-CWMYelCo.js";import"./useBreakpoints-DPNULOQ8.js";const A={title:"Shared/Components/Markdown",component:t,tags:["autodocs"],argTypes:{...p(t)}},c=d=>({components:{FSMarkdown:t},setup(){return{args:d}},template:`
    <FSMarkdown
      v-bind="args"
    />
  `}),n={render:c,args:{content:["# Title","## Subtitle","### Section","","Some **bold**, _italic_ and ~~strikethrough~~ text, with a variable: {{name}}.","A line","and the next one","","- A [link](https://www.dative-gpi.com/)","- A plain URL: https://www.dative-gpi.com/","  - A nested item","","1. First step","2. Second step","","> A note, or a quote","","Some `inline code`, and a block:","","```","const answer = 42;","```","","| Column | Value |","|---|---|","| A | 1 |","| B | 2 |","","---","","Raw HTML is escaped: <b>not bold</b>"].join(`
`),variableValues:{name:"John"}}},e={render:c,args:{content:"An image, hidden unless `showImages` is on:\n\n![Illustration](https://framerusercontent.com/images/yIHC5rcw1l2hbWpY4Vx3KxCsJw.jpg)",showImages:!0}},x=["Default","Images"];var o,a,s;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render,
  args: {
    content: [
      "# Title",
      "## Subtitle",
      "### Section",
      "",
      "Some **bold**, _italic_ and ~~strikethrough~~ text, with a variable: {{name}}.",
      "A line",
      "and the next one",
      "",
      "- A [link](https://www.dative-gpi.com/)",
      "- A plain URL: https://www.dative-gpi.com/",
      "  - A nested item",
      "",
      "1. First step",
      "2. Second step",
      "",
      "> A note, or a quote",
      "",
      "Some \`inline code\`, and a block:",
      "",
      "\`\`\`",
      "const answer = 42;",
      "\`\`\`",
      "",
      "| Column | Value |",
      "|---|---|",
      "| A | 1 |",
      "| B | 2 |",
      "",
      "---",
      "",
      "Raw HTML is escaped: <b>not bold</b>",
    ].join("\\n"),
    variableValues: { name: "John" },
  },
}`,...(s=(a=n.parameters)==null?void 0:a.docs)==null?void 0:s.source}}};var r,i,m;e.parameters={...e.parameters,docs:{...(r=e.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render,
  args: {
    content: "An image, hidden unless \`showImages\` is on:\\n\\n![Illustration](https://framerusercontent.com/images/yIHC5rcw1l2hbWpY4Vx3KxCsJw.jpg)",
    showImages: true,
  },
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{n as Default,e as Images,x as __namedExportsOrder,A as default};
