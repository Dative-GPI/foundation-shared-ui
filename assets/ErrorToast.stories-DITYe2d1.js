import{F as a}from"./FSErrorToast-TqGUcJQZ.js";import{F as s}from"./FSRow-DEtD5hfe.js";import{F as i}from"./FSButton-4CHE5SBg.js";import"./iframe-BaLUPea1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-DaXlGfLM.js";import"./useBreakpoints-mHBqkfQZ.js";import"./useColors-DQuKylj3.js";import"./css-C8MPQhzd.js";import"./VIcon-Cf7iXit6.js";import"./color-Dswuju6C.js";import"./size-xPJcOEsw.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSCol-dFQJg_tX.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./attrs-MHE5gvkP.js";const j={title:"Shared/Components/ErrorToast",component:a,tags:["autodocs"]},r={args:{args:{code1:"errors.missingorganisation",code2:"errors.noadminprivilege",code3:"errors.alreadyregistereduser"}},render:o=>({components:{FSErrorToast:a,FSRow:s,FSButton:i},props:Object.keys(o),setup(){return{...o}},template:`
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
      </FSRow>`})},k=["Variations"];var e,t,n;r.parameters={...r.parameters,docs:{...(e=r.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: {
    args: {
      code1: "errors.missingorganisation",
      code2: "errors.noadminprivilege",
      code3: "errors.alreadyregistereduser"
    }
  },
  render: (args) => ({
    components: { FSErrorToast, FSRow, FSButton },
    props: Object.keys(args),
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
}`,...(n=(t=r.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};export{r as Variations,k as __namedExportsOrder,j as default};
