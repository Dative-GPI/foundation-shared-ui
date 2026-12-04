import{af as b,Q as V,ag as S,ah as n,m as w,am as T,an as i,ao as d,a7 as k}from"./iframe-BA4YvDXV.js";import{f as h}from"./selection-B5SmPOXJ.js";import{F as C}from"./FSFolderTileUI-DJ45G2j9.js";import{F as O}from"./FSLoadTile-DA8twASC.js";import{a as U}from"./useFolders-anpyNEIP.js";import"./preload-helper-Dp1pzeXC.js";import"./FSEntityCountBadge-CVyog4tw.js";import"./FSColor-DiI2_LcP.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSRouterLink-CSHEO-RV.js";import"./useColors-Qw2_e5NM.js";import"./VProgressCircular-BHSwQN8w.js";import"./color-CtvvVvxy.js";import"./intersectionObserver-DXqyntog.js";import"./size-ChtvE9TN.js";import"./FSSpan-C8ID-C0D.js";import"./useSlots-DGj2SLml.js";import"./badge-D9p4Oj7n.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./FSLoader-CXsyNz-A.js";import"./elevation-BazApoNK.js";import"./VImg-BcS9Qjd9.js";import"./rounded-D1GhDbXm.js";import"./transition-9__N8JpF.js";import"./index-Cef_DBAF.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSTile-D8xU-9xf.js";import"./FSCheckbox-CUbUlTBh.js";import"./FSCol-BkhUY45U.js";import"./useRules-KhHjjM_C.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./density-DK8SSnBf.js";import"./index-BDQp_OpT.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./index-TAvX5UWw.js";import"./pathCrumb-Db-cq5HI.js";import"./base-3kTyIQyU.js";const B=b({name:"FSFolderTile",components:{FSFolderTileUI:C,FSLoadTile:O},props:{folderId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:a,entity:s}=U();return V(()=>e.folderId,()=>{o(e.folderId)},{immediate:!0}),{props:e,getting:a,entity:s}}});function E(e,o,a,s,$,x){const F=i("FSLoadTile"),I=i("FSFolderTileUI");return e.getting?(d(),n(F,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=l=>e.$emit("update:modelValue",l))},null,8,["selectable","modelValue"])):e.entity?(d(),n(I,w({key:1,code:e.entity.code,icon:e.entity.icon,label:e.entity.label,imageId:e.entity.imageId,bottomColor:e.entity.colors,recursiveFoldersIds:e.entity.recursiveFoldersIds,recursiveDashboardOrganisationsIds:e.entity.recursiveDashboardOrganisationsIds,recursiveDashboardShallowsIds:e.entity.recursiveDashboardShallowsIds,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=l=>e.$emit("update:modelValue",l))},e.$attrs),null,16,["code","icon","label","imageId","bottomColor","recursiveFoldersIds","recursiveDashboardOrganisationsIds","recursiveDashboardShallowsIds","selectable","modelValue"])):T("",!0)}const y=S(B,[["render",E]]);k();const{expect:p,fn:D}=__STORYBOOK_MODULE_TEST__,Ee={title:"Core/Components/Tiles/Folder",component:y,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{values:["1","2","3","6","7"],selected:[!1,!1,!1,!1,!1]}},render:e=>({components:{FSFolderTile:y},props:Object.keys(e),setup(){return{...e}},template:`
    <div style="display: flex; gap: 10px; flex-wrap: wrap; width: 100vw;">
      <FSFolderTile
        v-for="(folderId, index) in args.values"
        :key="index"
        :folderId="folderId"
        @auxclick="args.values.pop()"
        v-model="args.selected[index]"
      />
    </div>`})},t={args:{folderId:"1",selectable:!0,modelValue:!1,"onUpdate:modelValue":D()},play:async({canvasElement:e,userEvent:o,args:a})=>{await o.click(await h(e)),await p(a["onUpdate:modelValue"]).toHaveBeenCalledTimes(1),await p(a["onUpdate:modelValue"]).toHaveBeenCalledWith(!0)}},De=["Variations","SelectionEmitsOnce"];var m,u,c;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(c=(u=r.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var f,g,v;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(v=(g=t.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};export{t as SelectionEmitsOnce,r as Variations,De as __namedExportsOrder,Ee as default};
