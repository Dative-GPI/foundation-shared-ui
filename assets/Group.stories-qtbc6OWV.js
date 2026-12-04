import{aa as I,Q as w,ag as b,ah as p,m as T,am as k,an as n,a7 as S}from"./iframe-B-aTjdgU.js";import{f as O}from"./selection-C7rg7HsT.js";import{F as v}from"./FSGroupTileUI-DXHFlDoL.js";import{F as y}from"./FSLoadTile-Cfe8gZXY.js";import{a as C}from"./useGroups-DIdxDfBI.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-5AxeohR_.js";import"./FSColor-DFSmAlPn.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BKMTE8CP.js";import"./FSIconCard-N0xWBtB3.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./VImg-PXy5QiD8.js";import"./rounded-Da_MCWre.js";import"./transition-6b1RHmDX.js";import"./index-X_8bFy3h.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./FSTile-CHSlCXv8.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSCol-CbFaK-Y1.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./pathCrumb-Db-cq5HI.js";import"./base-xj8-rbMS.js";const G=I({name:"FSGroupTile",components:{FSGroupTileUI:v,FSLoadTile:y},props:{groupId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:r,getting:t,entity:s}=C();return w(()=>e.groupId,()=>{r(e.groupId)},{immediate:!0}),{props:e,getting:t,entity:s}}});function U(e,r,t,s,E,F){return e.getting?(n(),p(y,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[0]||(r[0]=i=>e.$emit("update:modelValue",i))},null,8,["selectable","modelValue"])):e.entity?(n(),p(v,T({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,recursiveGroupsIds:e.entity.recursiveGroupsIds,recursiveDeviceOrganisationsIds:e.entity.recursiveDeviceOrganisationsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":r[1]||(r[1]=i=>e.$emit("update:modelValue",i))},e.$attrs),null,16,["imageId","label","code","recursiveGroupsIds","recursiveDeviceOrganisationsIds","selectable","modelValue"])):k("",!0)}const V=b(G,[["render",U]]);S();const{expect:l,fn:B}=__STORYBOOK_MODULE_TEST__,Be={title:"Core/Components/Tiles/Group",component:V,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{values:["1","2"],selected:[!1,!1]}},render:e=>({components:{FSGroupTile:V},props:Object.keys(e),setup(){return{...e}},template:`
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
