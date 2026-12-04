import{F as i}from"./FSIconCard-DsBLk_nT.js";import"./iframe-BA_5j3Yx.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./FSIcon-VHWSg40z.js";import"./VIcon-cOSes0AN.js";const v={title:"Shared/Components/IconCard",component:i,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:"gradient"},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"standard"},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:"gradient"},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:"gradient"},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:"gradient"},{id:"8",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:(d,{argTypes:F})=>({components:{FSIconCard:i},props:Object.keys(F),setup(){return{...d}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSIconCard
        v-for="(entity, index) in args.values"
        :key="index"
        v-bind="entity"
      />
    </div>`})},x=["Variations"];var a,o,r;n.parameters={...n.parameters,docs:{...(a=n.parameters)==null?void 0:a.docs,source:{originalSource:`{
    args: {
      args: {
        values: [{
          id: "1",
          iconColor: "#FF0000",
          iconVariant: "base",
          backgroundColor: ["#0000FF", "#FFFFFF"],
          backgroundVariant: "gradient"
        }, {
          id: "2",
        }, {
          id: "3",
          icon: "mdi-account",
          backgroundColor: ["#0000FF"],
          backgroundVariant: "standard"
        }, {
          id: "4",
          icon: "mdi-account",
          backgroundColor: ["#0000FF", "#FF0000"],
          backgroundVariant: "gradient"
        }, {
          id: "5",
          icon: "mdi-account",
          backgroundColor: ["#0000FF"],
          backgroundVariant: "full"
        }, {
          id: "6",
          icon: "mdi-account",
          backgroundColor: "#FFFF8F",
          backgroundVariant: "full",
        }, {
          id: "6",
          icon: "mdi-account",
          backgroundColor: ["#FFFF8F", "#FF0000"],
          backgroundVariant: "gradient",
        }, {
          id: "7",
          icon: "mdi-account",
          backgroundColor: ["#FFFF8F", "#FF0000", "#FFFF8F"],
          backgroundVariant: "gradient",
        }, {
          id: "8",
          icon: "mdi-account",
          backgroundColor: ["#FF0000", "#FFFF8F", "#FF0000"],
          backgroundVariant: "gradient",
        }
      ],
        selected: [
          false,
          false,
          false
        ]
      }
    },
    render: (args, { argTypes }) => ({
    components: { FSIconCard },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSIconCard
        v-for="(entity, index) in args.values"
        :key="index"
        v-bind="entity"
      />
    </div>\`
  })
}`,...(r=(o=n.parameters)==null?void 0:o.docs)==null?void 0:r.source}}};export{n as Variations,x as __namedExportsOrder,v as default};
