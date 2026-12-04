import{aa as I,Q as w,ag as b,ah as p,m as T,am as k,an as n,a7 as S}from"./iframe-D8phHAxG.js";import{f as O}from"./selection-DlDa5KFY.js";import{F as v}from"./FSGroupTileUI-BIwX4hWI.js";import{F as y}from"./FSLoadTile-DJD68GNw.js";import{a as C}from"./useGroups-Eqsa31F6.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-BtB90iWh.js";import"./FSColor-DzmZQXTj.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-Cy5b825D.js";import"./FSIconCard-Kh_kvU4c.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./VImg-D-mh1uH4.js";import"./rounded-ClCisKvx.js";import"./transition-zBH6gLA1.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./FSTile-v4On63MG.js";import"./FSCheckbox-B1rqAk5J.js";import"./FSCol-BbYZQNrG.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./density-D6dIbi6y.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CEp_TJuG.js";const G=I({name:"FSGroupTile",components:{FSGroupTileUI:v,FSLoadTile:y},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:r,getting:t,entity:s}=C();return w(()=>e.groupId,()=>{r(e.groupId)},{immediate:!0}),{props:e,getting:t,entity:s}}});function U(e,r,t,s,E,F){return e.getting?(n(),p(y,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(n(),p(v,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[1]||(r[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):k("",!0)}const V=b(G,[["render",U]]);S();const{expect:l,fn:B}=__STORYBOOK_MODULE_TEST__,Be={title:"Core/Components/Tiles/Group",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:e=>({components:{FSGroupTile:V},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>`})},a={args:{groupId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":B()},play:async({canvasElement:e,userEvent:r,args:t})=>{await r.click(await O(e)),await l(t["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await l(t["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Ee=["Variations","SelectionEmitsOnce"];var m,d,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    args: {
      values: [
          "1",
          "2"
      ],
      selected: [
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSGroupTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSGroupTile
        v-for="(groupId, index) in args.values"
        :key="index"
        :groupId="groupId"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(u=(d=o.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var c,g,f;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    groupId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(f=(g=a.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{a as SelectionEmitsOnce,o as Variations,Ee as __namedExportsOrder,Be as default};
