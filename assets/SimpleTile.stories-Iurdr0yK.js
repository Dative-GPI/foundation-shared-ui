import{F as n}from"./FSSimpleTileUI-dW6RA9WO.js";import"./iframe-BaLUPea1.js";import"./FSIconCard-CK3ObY3Q.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./useColors-DQuKylj3.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./VImg-CDlrZXeL.js";import"./rounded-BmqS52hG.js";import"./transition-BGx4dyRK.js";import"./index-5jHbMU5G.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSTile-s91BNRLz.js";import"./FSCheckbox-xRO4DLnd.js";import"./FSCol-dFQJg_tX.js";import"./useRules-CcH8zU3k.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./density-BO_3Fu6Z.js";import"./index-DQw4OJGR.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./index-Bvdor4wQ.js";import"./preload-helper-Dp1pzeXC.js";const R={title:"Shared/Components/Tiles/SimpleTile",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{values:[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:i=>({components:{FSSimpleTileUI:n},props:Object.keys(i),setup(){return{...i}},template:`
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
