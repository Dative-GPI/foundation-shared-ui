import{F as n}from"./FSSimpleTileUI-DDnEHnEw.js";import"./iframe-Cj2ttLEu.js";import"./FSIconCard-8pg9lZCK.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./useColors-nOdo2XZ2.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./FSImage-mX7pKVD8.js";import"./FSImageUI-DmaRjYyo.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./VImg-CY5Q6A1W.js";import"./rounded-v9l-in7i.js";import"./transition-CN7hegjx.js";import"./index-BbGajGbl.js";import"./useImages-BGG_Z_GW.js";import"./composableFactory-DT0jZi-t.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cigt_R1y.js";import"./FSSpan-DOE4Ga_2.js";import"./useSlots-BCLRn2H4.js";import"./FSTile-B4YIWYrw.js";import"./FSCheckbox-k4OsyMXy.js";import"./FSCol-DHHZv121.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./density-Dm6Mlz-a.js";import"./index-BUVokY3D.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./index-CrqLqI5l.js";import"./preload-helper-Dp1pzeXC.js";const R={title:"Shared/Components/Tiles/SimpleTile",component:n,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{values:[{id:"1",label:"Tile 1",code:"code"},{id:"2",label:"Simple Icon tile 2",icon:"mdi-account",singleSelect:!0},{id:"3",label:"Simple tile with color",bottomColor:["#0000FF","#FFFFFF"]},{id:"4",label:"Simple tile with color",icon:"mdi-account",bottomColor:["#0000FF","#FF0000"],iconBackgroundColor:["#0000FF","#FF0000"],iconBackgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:i=>({components:{FSSimpleTileUI:n},props:Object.keys(i),setup(){return{...i}},template:`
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
