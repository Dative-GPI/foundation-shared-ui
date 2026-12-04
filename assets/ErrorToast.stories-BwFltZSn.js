import{F as n}from"./FSErrorToast-3EympGZo.js";import{F as i}from"./FSRow-DXg4tkDj.js";import{F as p}from"./FSButton-KNHNJCt6.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-VHWSg40z.js";import"./useBreakpoints-D9vy3l3Y.js";import"./useColors-DoMEMiiA.js";import"./css-BG3pk8St.js";import"./VIcon-cOSes0AN.js";import"./color-D0naL10Y.js";import"./size-CIMC8sfB.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSCol-DsQBcOF1.js";import"./FSRouterLink-BYy7ekAH.js";import"./FSText-D7oq31NB.js";import"./FSCard-lj7OQw6v.js";import"./VProgressCircular-C_aG1KR6.js";import"./intersectionObserver-BPbDnlb2.js";const j={title:"Shared/Components/ErrorToast",component:n,tags:["autodocs"]},r={args:{args:{code1:"errors.missingorganisation",code2:"errors.noadminprivilege",code3:"errors.alreadyregistereduser"}},render:(a,{argTypes:s})=>({components:{FSErrorToast:n,FSRow:i,FSButton:p},props:Object.keys(s),setup(){return{...a}},template:`
      <FSRow gap="10px" align="bottom-center">
        <FSErrorToast
          :errorCode="args.code1"
          variant="standard"
        >
        <template #footer>
          <FSRow align="center-center">
            <FSButton
              color="error"
              label="Delete"
              variant="full"
            />
          </FSRow>
        </template>
        </FSErrorToast>
        <FSErrorToast
          :errorCode="args.code2"
        />
        <FSErrorToast
          :errorCode="args.code3"
        />
      </FSRow>`})},k=["Variations"];var o,e,t;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    args: {
      code1: "errors.missingorganisation",
      code2: "errors.noadminprivilege",
      code3: "errors.alreadyregistereduser"
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSErrorToast, FSRow, FSButton },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
      <FSRow gap="10px" align="bottom-center">
        <FSErrorToast
          :errorCode="args.code1"
          variant="standard"
        >
        <template #footer>
          <FSRow align="center-center">
            <FSButton
              color="error"
              label="Delete"
              variant="full"
            />
          </FSRow>
        </template>
        </FSErrorToast>
        <FSErrorToast
          :errorCode="args.code2"
        />
        <FSErrorToast
          :errorCode="args.code3"
        />
      </FSRow>\`
  })
}`,...(t=(e=r.parameters)==null?void 0:e.docs)==null?void 0:t.source}}};export{r as Variations,k as __namedExportsOrder,j as default};
