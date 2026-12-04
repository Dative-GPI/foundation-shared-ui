import{F as d}from"./FSIconCard-DZDghA4P.js";import"./iframe-BA4YvDXV.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";const v={title:"Shared/Components/IconCard",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:"gradient"},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"standard"},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:"gradient"},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:"gradient"},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:"gradient"},{id:"8",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:a=>({components:{FSIconCard:d},props:Object.keys(a),setup(){return{...a}},template:`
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
