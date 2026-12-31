import{a as H,b as J}from"./properties-BMq2UD_t.js";import{a as W,F as L}from"./FSMarkdownField-DuWad0Qo.js";import{F as e}from"./FSRichTextField-B0rQFwfT.js";import{F as M}from"./FSCol-DMOCFiX8.js";import"./iframe-QyqT_2C4.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-SI6XV_6U.js";import"./FSSearchField-BqdP2IoP.js";import"./FSTextField-BjafCj9E.js";import"./FSBaseField-CAiNz-mM.js";import"./FSSpan-xQAFXdYG.js";import"./useSlots-DXyfLvAW.js";import"./useTextFonts-BI8h0ufG.js";import"./useBreakpoints-DNvbRGDk.js";import"./FSRow-xJ-qW8-Z.js";import"./css-1aRicoCy.js";import"./useRules-DQKIhHe6.js";import"./useColors-ZRmFGePm.js";import"./VInput-CcJGcy18.js";import"./VIcon-BxpqLi_P.js";import"./color-D9QnzjdJ.js";import"./size-DIT7cU7l.js";import"./index-BJpyORQ1.js";import"./transition-CjAUwc8X.js";import"./density-Dcin4X7K.js";import"./FSButton-YORmWKyJ.js";import"./FSRouterLink-5sxPwtsQ.js";import"./FSText-D3E8ajF9.js";import"./FSIcon-DWFB6_mQ.js";import"./FSCard-DScNKM0y.js";import"./VProgressCircular-BqwXfPEn.js";import"./intersectionObserver-1kdTzm0k.js";import"./attrs-MHE5gvkP.js";import"./VTextField--V5ci55K.js";import"./VField-D5hl694r.js";import"./VLabel-ByE3ndDs.js";import"./loader-BOFz_yvj.js";import"./VProgressLinear-D_a9G1P8.js";import"./anchor-Dyu46PMu.js";import"./rounded-DV--YyXZ.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ChHn_CqX.js";import"./forwardRefs-C-GTDzx5.js";import"./index-7uazTp-I.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-Ddivi6QP.js";import"./VDialog-BjoJluIG.js";import"./VOverlay-DccJRVLm.js";import"./lazy-C1D2Du4o.js";import"./router-4a0_ZTME.js";import"./scopeId-y_gqY-u-.js";import"./dialog-transition-D20JI_Hb.js";import"./FSSlideGroup-CN6hvplC.js";import"./FSButtonNextIcon-Dq2GLU8_.js";import"./VSlideGroup-CLlwZa_P.js";import"./group-Cl8bIyWd.js";import"./VSlideGroupItem-BPC892Vd.js";import"./FSToggleSet-C2104QPA.js";import"./FSWrapGroup-IlkWhtVJ.js";import"./FSCheckbox-C4Hglay9.js";import"./VCheckboxBtn-CHR46XIO.js";import"./VSelectionControl-Bz32RH_k.js";import"./index-BTb9hcEt.js";import"./FSFadeOut-DspUgE_n.js";import"./FSLoader-DsjCr_XA.js";import"./elevation-BoErLJ_a.js";import"./FSRadio-CUa_SBQR.js";import"./VSelect-C1J3GYlS.js";import"./VList-BoHtmriz.js";import"./border-CWBXqozT.js";import"./variant-DnV325QX.js";import"./VImg-fqzqBs6j.js";import"./VMenu-BMC8dCZK.js";import"./filter-BZY3XmcU.js";import"./FSMenu-C42rPyRc.js";import"./FSTextArea-pyDE15jI.js";import"./FSMarkdown-M3-jHA4P.js";const lt={title:"Shared/Components/Input fields/RichTextField",component:e,tags:["autodocs"],argTypes:{...J([W,L,M],e),...H(e)}},T=[{code:"name",defaultValue:"DefaultName",label:"Name"},{code:"age",defaultValue:"18",label:"Age"},{code:"country",defaultValue:"World",label:"Country"},{code:"city",defaultValue:"Capital",label:"City"}],E=s=>({components:{FSRichTextField:e,FSCol:M},setup(){return{args:s}},template:`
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
