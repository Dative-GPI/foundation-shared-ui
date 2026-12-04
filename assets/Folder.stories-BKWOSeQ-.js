import{aa as b,Q as V,ag as F,ah as i,m as w,am as S,an as n,a7 as T}from"./iframe-B-aTjdgU.js";import{f as k}from"./selection-C7rg7HsT.js";import{_ as v}from"./FSFolderTileUI-DyYukqzF.js";import{F as y}from"./FSLoadTile-Cfe8gZXY.js";import{a as h}from"./useFolders-okUlqvMf.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-5AxeohR_.js";import"./FSColor-DFSmAlPn.js";import"./FSCard-BZg6SCzt.js";import"./FSRow-CA_gLnG8.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./FSRouterLink-qMGg9vPi.js";import"./useColors-CjhsT2PJ.js";import"./VProgressCircular-BVXw5LOz.js";import"./color-CmU1hPGL.js";import"./intersectionObserver-DeAXVn_K.js";import"./size-DBAVtyfh.js";import"./FSSpan-C0hD_rtU.js";import"./useSlots-BVnWFlln.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BKMTE8CP.js";import"./FSIconCard-N0xWBtB3.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./FSImage-Cp34fl0m.js";import"./FSImageUI-BG-m5gxK.js";import"./FSLoader-DZ-LUQqf.js";import"./elevation-CvGBrAyr.js";import"./VImg-PXy5QiD8.js";import"./rounded-Da_MCWre.js";import"./transition-6b1RHmDX.js";import"./index-X_8bFy3h.js";import"./useImages-CfGbAlVp.js";import"./composableFactory-Cvrq7u9E.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DBUnenEz.js";import"./FSTile-CHSlCXv8.js";import"./FSCheckbox-DFocgNdJ.js";import"./FSCol-CbFaK-Y1.js";import"./useRules-JJhMymbD.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-DpcavDsw.js";import"./VSelectionControl-DDcQOR_-.js";import"./density-CdvoM63E.js";import"./index-CE-Aj58t.js";import"./VLabel-B-9cqiXH.js";import"./VInput-D4_Ml9uG.js";import"./index-DFnmWODV.js";import"./pathCrumb-Db-cq5HI.js";import"./base-xj8-rbMS.js";const C=b({name:"FSFolderTile",components:{FSFolderTileUI:v,FSLoadTile:y},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:a,entity:s}=h();return V(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:a,entity:s}}});function O(e,o,a,s,B,E){return e.getting?(n(),i(y,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},null,8,["selectable","modelValue"])):e.entity?(n(),i(v,w({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=l=>e.$emit("update:modelValue",l))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):S("",!0)}const I=F(C,[["render",O]]);T();const{expect:d,fn:U}=__STORYBOOK_MODULE_TEST__,Ue={title:"Core/Components/Tiles/Folder",component:I,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:e=>({components:{FSFolderTile:I},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},t={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":U()},play:async({canvasElement:e,userEvent:o,args:a})=>{await o.click(await k(e)),await d(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await d(a["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},Be=["Variations","SelectionEmitsOnce"];var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    args: {
      values: [
          "1",
          "2",
          "3",
          "6",
          "7"
      ],
      selected: [
        false,
        false,
        false,
        false,
        false
      ]
    }
  },
  render: (args) => ({
    components: { FSFolderTile },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>\`
  })
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var c,f,g;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    folderId: "1",
    selectable: true,
    modelValue: false,
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledWith(true);
  }
}`,...(g=(f=t.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};export{t as SelectionEmitsOnce,r as Variations,Be as __namedExportsOrder,Ue as default};
