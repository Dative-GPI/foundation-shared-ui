import{a as H,b as J}from"./properties-BMq2UD_t.js";import{a as W,F as L}from"./FSMarkdownField-DCyrjk8j.js";import{F as e}from"./FSRichTextField-BGz8Nsvy.js";import{F as M}from"./FSCol-DuxGvjN4.js";import"./iframe-CkBeCRg1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-C1RegpxZ.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./FSSpan-DBfiF-xO.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useRules-C3IZK6GJ.js";import"./useColors-DXDGzb1e.js";import"./VInput-CStiaVpG.js";import"./VIcon-Ctu31ROp.js";import"./color-Ct6aOhJY.js";import"./size-DKGPRplY.js";import"./index-CDns08Hh.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./FSIcon-rdcTBtW6.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-3J56CBo6.js";import"./VDialog-CRXiEEZ-.js";import"./VOverlay-Ci3oKc1-.js";import"./lazy-DaoKV79x.js";import"./router-CdDLp_WU.js";import"./scopeId-VOBto022.js";import"./dialog-transition-UweVePck.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./VSlideGroup-CY3ob_ic.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSToggleSet-DQrYcJUh.js";import"./FSWrapGroup-C6MTPZwp.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSLoader-KN3S_Lf-.js";import"./elevation-CKTqC80q.js";import"./FSRadio-B-4Kg8fs.js";import"./VSelect-Dr2SkROj.js";import"./VList-CahlOJM2.js";import"./border-BXlwZ-YJ.js";import"./variant-DgP50nPh.js";import"./VImg-iqPmkQz6.js";import"./VMenu-CGYtmB1Y.js";import"./filter-DjJHCnPl.js";import"./FSMenu-DzEGrQ-T.js";import"./FSTextArea-CuwNffP_.js";import"./FSMarkdown-D9ZkZcp3.js";const lt={title:"Shared/Components/Input fields/RichTextField",component:e,tags:["autodocs"],argTypes:{...J([W,L,M],e),...H(e)}},T=[{code:"name",defaultValue:"DefaultName",label:"Name"},{code:"age",defaultValue:"18",label:"Age"},{code:"country",defaultValue:"World",label:"Country"},{code:"city",defaultValue:"Capital",label:"City"}],E=s=>({components:{FSRichTextField:e,FSCol:M},setup(){return{args:s}},template:`
    <FSCol
      gap="24px"
    >
      <FSRichTextField
        v-model="args.modelValue"
        v-bind="args"
      />
      <FSRichTextField
        v-bind="args"
        variant="readonly"
      />
    </FSCol>
  `}),t=s=>({components:{FSRichTextField:e},setup(){return{args:s}},template:`
    <FSRichTextField
      v-model="args.modelValue"
      v-bind="args"
    />
  `}),r={render:E,args:{label:"Rich text",modelValue:'{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Hello I am ","type":"text","version":1},{"type":"variable","version":1,"code":"name","defaultValue":"defaultName"}],"direction":"ltr","format":"","indent":0,"type":"heading","version":1,"tag":"h1"},{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"I come from ","type":"text","version":1},{"type":"variable","version":1,"code":"country","defaultValue":"World"},{"detail":0,"format":0,"mode":"normal","style":"","text":" and I am ","type":"text","version":1},{"type":"variable","version":1,"code":"age","defaultValue":"defaultAge"},{"detail":0,"format":0,"mode":"normal","style":"","text":".","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1},{"children":[],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}',variableReferences:T,variableValues:{name:"John",age:"25"}}},o={render:E,args:{label:"Markdown",format:"markdown",modelValue:`# Hello I am {{name}}

I come from **{{country}}** and I am {{age}}.

- Click [here](https://www.dative-gpi.com/) to visit a _marvelous_ website
- Raw HTML such as <script>alert(1)<\/script> is escaped`,variableReferences:T,variableValues:{name:"John",age:"25"}}},a={render:t,args:{label:"Rich text, 2 rows",rows:2,modelValue:null}},i={render:t,args:{label:"Disabled rich text, with description",description:"Description",disabled:!0,modelValue:'{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Click ","type":"text","version":1},{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"here","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"link","version":1,"rel":"noreferrer","target":"_blank","title":"","url":"https://www.dative-gpi.com/"},{"detail":0,"format":0,"mode":"normal","style":"","text":" to visit a marvelous website","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}'}},n={render:t,args:{variant:"readonly",modelValue:'{"root":{"children":[{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"Click ","type":"text","version":1},{"children":[{"detail":0,"format":0,"mode":"normal","style":"","text":"here","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"link","version":1,"rel":"noreferrer","target":"_blank","title":"","url":"https://www.dative-gpi.com/"},{"detail":0,"format":0,"mode":"normal","style":"","text":" to visit a marvelous website","type":"text","version":1}],"direction":"ltr","format":"","indent":0,"type":"paragraph","version":1}],"direction":"ltr","format":"","indent":0,"type":"root","version":1}}'}},l={render:t,args:{variant:"readonly",modelValue:`# Hello I am {{name}}

Click [here](https://www.dative-gpi.com/) to visit a **marvelous** website`,variableValues:{name:"John"}}},m={render:t,args:{variant:"readonly",emptyLabel:"Empty label",modelValue:null}},mt=["Default","Markdown","Empty","Disabled","Readonly","ReadonlyMarkdown","ReadonlyEmpty"];var d,p,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: renderWithResult,
  args: {
    label: "Rich text",
    modelValue: "{\\"root\\":{\\"children\\":[{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"Hello I am \\",\\"type\\":\\"text\\",\\"version\\":1},{\\"type\\":\\"variable\\",\\"version\\":1,\\"code\\":\\"name\\",\\"defaultValue\\":\\"defaultName\\"}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"heading\\",\\"version\\":1,\\"tag\\":\\"h1\\"},{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"I come from \\",\\"type\\":\\"text\\",\\"version\\":1},{\\"type\\":\\"variable\\",\\"version\\":1,\\"code\\":\\"country\\",\\"defaultValue\\":\\"World\\"},{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\" and I am \\",\\"type\\":\\"text\\",\\"version\\":1},{\\"type\\":\\"variable\\",\\"version\\":1,\\"code\\":\\"age\\",\\"defaultValue\\":\\"defaultAge\\"},{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\".\\",\\"type\\":\\"text\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"paragraph\\",\\"version\\":1},{\\"children\\":[],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"paragraph\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"root\\",\\"version\\":1}}",
    variableReferences,
    variableValues: { name: "John", age: "25" },
  },
}`,...(c=(p=r.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var u,v,y;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: renderWithResult,
  args: {
    label: "Markdown",
    format: "markdown",
    modelValue: "# Hello I am {{name}}\\n\\nI come from **{{country}}** and I am {{age}}.\\n\\n- Click [here](https://www.dative-gpi.com/) to visit a _marvelous_ website\\n- Raw HTML such as <script>alert(1)<\/script> is escaped",
    variableReferences,
    variableValues: { name: "John", age: "25" },
  },
}`,...(y=(v=o.parameters)==null?void 0:v.docs)==null?void 0:y.source}}};var f,h,g;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render,
  args: {
    label: "Rich text, 2 rows",
    rows: 2,
    modelValue: null,
  },
}`,...(g=(h=a.parameters)==null?void 0:h.docs)==null?void 0:g.source}}};var x,b,w;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render,
  args: {
    label: "Disabled rich text, with description",
    description: "Description",
    disabled: true,
    modelValue: "{\\"root\\":{\\"children\\":[{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"Click \\",\\"type\\":\\"text\\",\\"version\\":1},{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"here\\",\\"type\\":\\"text\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"link\\",\\"version\\":1,\\"rel\\":\\"noreferrer\\",\\"target\\":\\"_blank\\",\\"title\\":\\"\\",\\"url\\":\\"https://www.dative-gpi.com/\\"},{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\" to visit a marvelous website\\",\\"type\\":\\"text\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"paragraph\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"root\\",\\"version\\":1}}",
  },
}`,...(w=(b=i.parameters)==null?void 0:b.docs)==null?void 0:w.source}}};var V,k,R;n.parameters={...n.parameters,docs:{...(V=n.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render,
  args: {
    variant: "readonly",
    modelValue: "{\\"root\\":{\\"children\\":[{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"Click \\",\\"type\\":\\"text\\",\\"version\\":1},{\\"children\\":[{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\"here\\",\\"type\\":\\"text\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"link\\",\\"version\\":1,\\"rel\\":\\"noreferrer\\",\\"target\\":\\"_blank\\",\\"title\\":\\"\\",\\"url\\":\\"https://www.dative-gpi.com/\\"},{\\"detail\\":0,\\"format\\":0,\\"mode\\":\\"normal\\",\\"style\\":\\"\\",\\"text\\":\\" to visit a marvelous website\\",\\"type\\":\\"text\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"paragraph\\",\\"version\\":1}],\\"direction\\":\\"ltr\\",\\"format\\":\\"\\",\\"indent\\":0,\\"type\\":\\"root\\",\\"version\\":1}}",
  },
}`,...(R=(k=n.parameters)==null?void 0:k.docs)==null?void 0:R.source}}};var F,S,C;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render,
  args: {
    variant: "readonly",
    modelValue: "# Hello I am {{name}}\\n\\nClick [here](https://www.dative-gpi.com/) to visit a **marvelous** website",
    variableValues: { name: "John" },
  },
}`,...(C=(S=l.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};var I,_,D;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render,
  args: {
    variant: "readonly",
    emptyLabel: "Empty label",
    modelValue: null,
  },
}`,...(D=(_=m.parameters)==null?void 0:_.docs)==null?void 0:D.source}}};export{r as Default,i as Disabled,a as Empty,o as Markdown,n as Readonly,m as ReadonlyEmpty,l as ReadonlyMarkdown,mt as __namedExportsOrder,lt as default};
