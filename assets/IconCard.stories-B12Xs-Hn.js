import{F as d}from"./FSIconCard-CHNgtWNx.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCard-CKKbtyWX.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./useColors-B7w7mNm3.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";const v={title:"Shared/Components/IconCard",component:d,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},n={args:{args:{values:[{id:"1",iconColor:"#FF0000",iconVariant:"base",backgroundColor:["#0000FF","#FFFFFF"],backgroundVariant:"gradient"},{id:"2"},{id:"3",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"standard"},{id:"4",icon:"mdi-account",backgroundColor:["#0000FF","#FF0000"],backgroundVariant:"gradient"},{id:"5",icon:"mdi-account",backgroundColor:["#0000FF"],backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:"#FFFF8F",backgroundVariant:"full"},{id:"6",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000"],backgroundVariant:"gradient"},{id:"7",icon:"mdi-account",backgroundColor:["#FFFF8F","#FF0000","#FFFF8F"],backgroundVariant:"gradient"},{id:"8",icon:"mdi-account",backgroundColor:["#FF0000","#FFFF8F","#FF0000"],backgroundVariant:"gradient"}],selected:[!1,!1,!1]}},render:a=>({components:{FSIconCard:d},props:Object.keys(a),setup(){return{...a}},template:`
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
