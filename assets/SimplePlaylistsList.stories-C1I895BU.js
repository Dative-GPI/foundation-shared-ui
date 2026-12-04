import{af as d,Q as u,ag as S,ah as f,m as g,an as y,ao as _,a7 as L}from"./iframe-BA4YvDXV.js";import{F as a}from"./FSSimpleList-DvHaDHra.js";import{u as F}from"./usePlaylists-CFM4b6xV.js";import{a as P,b as C}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CXpG3h5N.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./FSCol-BkhUY45U.js";import"./FSLoader-CXsyNz-A.js";import"./useColors-Qw2_e5NM.js";import"./color-CtvvVvxy.js";import"./elevation-BazApoNK.js";import"./FSFadeOut-D-qUiHQN.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./VSlideGroup-B0fOBuHd.js";import"./index-TAvX5UWw.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSSearchField-BfwWL2AK.js";import"./FSTextField-DLxNFMCw.js";import"./FSBaseField-9KDtNB4R.js";import"./useRules-KhHjjM_C.js";import"./VTextField-CtxAJ1i6.js";import"./VField-5SsD88Un.js";import"./transition-9__N8JpF.js";import"./VLabel-zolNNKkz.js";import"./VInput-AALbDZC4.js";import"./density-DK8SSnBf.js";import"./loader-DprC_eDj.js";import"./VProgressLinear-DB33WBoE.js";import"./anchor-CMOPXtNZ.js";import"./rounded-D1GhDbXm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cef_DBAF.js";import"./FSImage-CvnxvP9S.js";import"./FSImageUI-DCLfBXnO.js";import"./VImg-BcS9Qjd9.js";import"./useImages-CFcpUKja.js";import"./composableFactory-cLXb6STv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BnZISbPR.js";import"./FSTile-D8xU-9xf.js";import"./FSCheckbox-CUbUlTBh.js";import"./VCheckboxBtn-DRKJDTeN.js";import"./VSelectionControl-BZmTmmtK.js";import"./index-BDQp_OpT.js";import"./FSButtonEditIcon-BC_gBNzu.js";import"./FSButtonRemoveIcon-47qECQ7M.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-3kTyIQyU.js";const h=d({name:"FSSimplePlaylistsList",components:{FSSimpleList:a},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:r,getMany:p,fetching:m}=F();return u(()=>t.playlistFilters,()=>{p(t.playlistFilters)},{immediate:!0}),{playlists:r,fetching:m}}});function O(t,r,p,m,l,b){const c=y("FSSimpleList");return _(),f(c,g({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=S(h,[["render",O]]);L();const{action:k}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...C([a],o),...P(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>k("clicked item")(t)})}},Kt=["Default"];var e,s,n;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSimplePlaylistsList },
    setup() {
      return { args };
    },
    template: \`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    \`,
  }),
  args: {
    tileProps: (item: any) => ({
      onClick: () => action("clicked item")(item),
    }),
  },
}`,...(n=(s=i.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};export{i as Default,Kt as __namedExportsOrder,It as default};
