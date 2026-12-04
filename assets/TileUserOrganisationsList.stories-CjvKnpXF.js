import{af as F,Q as L,ag as S,ah as v,aj as y,m as C,an as m,ao as h,b as w,a7 as E}from"./iframe-BA4YvDXV.js";import{f as _}from"./selection-B5SmPOXJ.js";import{a as I,b as $}from"./properties-Qw-O9fbT.js";import{F as f}from"./FSTileList-CtG19ea4.js";import{F as k}from"./FSUserOrganisationTileUI-zoJCpnUk.js";import{L as B}from"./lists-Dmp0D7yf.js";import{u as D}from"./useUserOrganisations-C7eZ-Sy9.js";import"./preload-helper-Dp1pzeXC.js";import"./FSCol-BkhUY45U.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSLoader-CXsyNz-A.js";import"./useColors-Qw2_e5NM.js";import"./color-CtvvVvxy.js";import"./elevation-BazApoNK.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./FSRow-CXpG3h5N.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./VSlideGroup-B0fOBuHd.js";import"./index-TAvX5UWw.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSSearchField-BfwWL2AK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSSimpleTileUI-BhxVltiI.js";import"./FSIconCard-DZDghA4P.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./VImg-BcS9Qjd9.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSTile-D8xU-9xf.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-3kTyIQyU.js";const q=F({name:"FSTileUserOrganisationsList",components:{FSTileList:f,FSUserOrganisationTileUI:k},props:{userOrganisationFilters:{type:Object,required:!1,default:()=>({})},modelValue:{type:Array,required:!1},selectable:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e){const{entities:o,getMany:r,fetching:n}=D();return L(()=>e.userOrganisationFilters,()=>{r(e.userOrganisationFilters)},{immediate:!0}),{props:e,userOrganisations:o,fetching:n,ListDirections:B}}});function j(e,o,r,n,O,M){const V=m("FSUserOrganisationTileUI"),T=m("FSTileList");return h(),v(T,C({items:e.userOrganisations,loading:e.fetching,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=t=>e.$emit("update:modelValue",t))},e.$attrs),{"item.tile":y(({item:t,toggleSelect:U,direction:b})=>[w(V,{imageId:t.imageId,name:t.name,roleLabel:t.roleLabel,roleIcon:t.roleIcon,admin:t.admin,width:b===e.ListDirections.Column?"fill":void 0,selectable:e.props.selectable,modelValue:(e.props.modelValue??[]).includes(t.id),"onUpdate:modelValue":K=>U(t)},null,8,["imageId","name","roleLabel","roleIcon","admin","width","selectable","modelValue","onUpdate:modelValue"])]),_:1},16,["items","loading","selectable","modelValue"])}const s=S(q,[["render",j]]);E();const{expect:A,fn:H}=__STORYBOOK_MODULE_TEST__,st={title:"Core/Components/Lists/Tile Lists/TileUserOrganisationsList",component:s,tags:["autodocs"],argTypes:{...$([f],s),...I(s)}},a={render:e=>({components:{FSTileUserOrganisationsList:s},setup(){return{args:e}},template:`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelValue:[],userOrganisationFilters:{}}},i={args:{selectable:!0,modelValue:[],userOrganisationFilters:{},"onUpdate:modelValue":H()},play:async({canvasElement:e,userEvent:o,args:r})=>{await o.click(await _(e)),await A(r["onUpdate:modelValue"]).toHaveBeenCalledTimes(1)}},nt=["Default","SelectionEmitsOnce"];var l,p,d;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTileUserOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSTileUserOrganisationsList
      v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args:{
    modelValue: [],
    userOrganisationFilters: {}
  }
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,c,g;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    selectable: true,
    modelValue: [],
    userOrganisationFilters: {},
    "onUpdate:modelValue": fn()
  },
  play: async ({ canvasElement, userEvent, args }) => {
    await userEvent.click(await findTileCheckbox(canvasElement));
    await expect(args["onUpdate:modelValue"]).toHaveBeenCalledTimes(1);
  }
}`,...(g=(c=i.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{a as Default,i as SelectionEmitsOnce,nt as __namedExportsOrder,st as default};
