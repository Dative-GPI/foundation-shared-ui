import{F as d}from"./FSIconCard-CNk1mSrq.js";import"./iframe-o7GgpNdu.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-Ddd0yIaT.js";import"./FSRow-DM2IM-Hj.js";import"./css-A97KoUEy.js";import"./useBreakpoints-6tUIJjJR.js";import"./FSRouterLink-BG_A7DIL.js";import"./useColors-BNi1wxOe.js";import"./VProgressCircular-CtxYPqn-.js";import"./color-DDM4Y9pa.js";import"./intersectionObserver-DX81dqJW.js";import"./size-DhAKDz45.js";import"./FSIcon-isME0-an.js";import"./VIcon-D02Iicnb.js";const v={title:"Shared/Components/IconCard",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:"gradient"},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"standard"},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:"gradient"},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:"gradient"},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:"gradient"},{id:"8",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:a=>({components:{FSIconCard:d},props:Object.keys(a),setup(){return{...a}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSIconCard
        v-for="(entity, index) in args.values"
        :key="index"
        v-bind="entity"
      />
    </div>`})},y=["Variations"];var o,r,i;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
    render: (args) => ({
    components: { FSIconCard },
    props: Object.keys(args),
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
}`,...(i=(r=n.parameters)==null?void 0:r.docs)==null?void 0:i.source}}};export{n as Variations,y as __namedExportsOrder,v as default};
