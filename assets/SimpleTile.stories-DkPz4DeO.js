import{F as n}from"./FSSimpleTileUI-Cy5b825D.js";import"./iframe-D8phHAxG.js";import"./FSIconCard-Kh_kvU4c.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./VImg-D-mh1uH4.js";import"./rounded-ClCisKvx.js";import"./transition-zBH6gLA1.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSTile-v4On63MG.js";import"./FSCheckbox-B1rqAk5J.js";import"./FSCol-BbYZQNrG.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./density-D6dIbi6y.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./preload-helper-Dp1pzeXC.js";const R={title:"Shared/Components/Tiles/SimpleTile",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{values:[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:i=>({components:{FSSimpleTileUI:n},props:Object.keys(i),setup(){return{...i}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSSimpleTileUI
        v-for="(entity, index) in args.values"
        :key="index"
        v-model="args.selected[index]"
        v-bind="entity"
      />
    </div>`})},W=["Variations"];var o,t,r;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
    args: {
      args: {
        values: [{
          id: "1",
          label: "Tile 1",
          code: "code"
        }, {
          id: "2",
          label: "Simple Icon tile 2",
          icon: "mdi-account",
          singleSelect: true
        }, {
          id: "3",
          label: "Simple tile with color",
          bottomColor: ["#0000FF", "#FFFFFF"]
        }, {
          id: "4",
          label: "Simple tile with color",
          icon: "mdi-account",
          bottomColor: ["#0000FF", "#FF0000"],
          iconBackgroundColor: ["#0000FF", "#FF0000"],
          iconBackgroundVariant: "gradient"
        }
      ],
        selected: [
          false,
          false,
          false
        ]
      }
    },
    render: (args) => ({
    components: { FSSimpleTileUI },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSSimpleTileUI
        v-for="(entity, index) in args.values"
        :key="index"
        v-model="args.selected[index]"
        v-bind="entity"
      />
    </div>\`
  })
}`,...(r=(t=e.parameters)==null?void 0:t.docs)==null?void 0:r.source}}};export{e as Variations,W as __namedExportsOrder,R as default};
