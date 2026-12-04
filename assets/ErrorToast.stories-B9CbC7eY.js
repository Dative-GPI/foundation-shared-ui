import{F as a}from"./FSErrorToast-C1Yarb9G.js";import{F as s}from"./FSRow-DNEYkt72.js";import{F as i}from"./FSButton-DWPN6ylZ.js";import"./iframe-D8phHAxG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSIcon-CZJwt2jm.js";import"./useBreakpoints-8x5inhSQ.js";import"./useColors-DVdtQ7FF.js";import"./css-6AmbDtvG.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSCol-BbYZQNrG.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";const j={title:"Shared/Components/ErrorToast",component:a,tags:["autodocs"]},r={args:{args:{code1:"errors.missingorganisation",code2:"errors.noadminprivilege",code3:"errors.alreadyregistereduser"}},render:o=>({components:{FSErrorToast:a,FSRow:s,FSButton:i},props:Object.keys(o),setup(){return{...o}},template:`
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
