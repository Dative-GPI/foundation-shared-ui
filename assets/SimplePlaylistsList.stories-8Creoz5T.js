import{ag as c,Q as d,ah as u,ai as S,m as f,ao as g,a9 as y}from"./iframe-NOOuIVJP.js";import{_ as r}from"./FSSimpleList-C9a2Lpgq.js";import{u as _}from"./usePlaylists-09skvUYO.js";import{a as L,b as F}from"./properties-Bh9z9y1n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CSBPuudd.js";import"./css-D9NnPETD.js";import"./useBreakpoints-CfpCe0NK.js";import"./FSCol-DTvp4F8g.js";import"./FSLoader-DzclIPYn.js";import"./useColors-C6HoPENk.js";import"./color-DOKUdgvp.js";import"./elevation-BvLzn9hC.js";import"./FSFadeOut-DshEFHmU.js";import"./FSSlideGroup-D94IRfZr.js";import"./FSButtonNextIcon-CmwpnP3Q.js";import"./FSButton-iHA6xtM_.js";import"./FSRouterLink-DTf7F-eB.js";import"./FSText-CCa8W54v.js";import"./useSlots-CU67mdLL.js";import"./FSSpan-D97HOzGb.js";import"./FSIcon-DFcSGj-g.js";import"./VIcon-C3YxqTUP.js";import"./size-Ct91e7g0.js";import"./FSCard-GHn5GFDo.js";import"./VProgressCircular-DqV_n_Pr.js";import"./intersectionObserver-B0YJ_XsX.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DTDrPNIu.js";import"./index-BS_pflUw.js";import"./group-0sj8x2E-.js";import"./VSlideGroupItem-EHK_xcwG.js";import"./FSSearchField-BGaEikK2.js";import"./FSTextField-yxpzpg68.js";import"./FSBaseField-BkOwd1uu.js";import"./useRules-D4-NOEXG.js";import"./VTextField-gHlW_0gV.js";import"./VField-CoKPyKCp.js";import"./transition-CbLADWSe.js";import"./VLabel-DJLauuIs.js";import"./VInput-BxhlSq6N.js";import"./density-Df1sjp5q.js";import"./loader-kxGo9Cr1.js";import"./VProgressLinear-Ei_bQ49o.js";import"./anchor-Bx57N36O.js";import"./rounded-qLpUP04I.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-PZFtv_1K.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cf2gz_yp.js";import"./props-CkbQL5BV.js";import"./FSImage-DyMRlqQX.js";import"./FSImageUI-BvaDbFas.js";import"./VImg-cYISC_l7.js";import"./useImages-DzqCkxsC.js";import"./composableFactory-CEV_0DGi.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CisiTwJd.js";import"./FSTile-45hhgRqR.js";import"./FSCheckbox-CYgt_ITW.js";import"./VCheckboxBtn-CXzYbwna.js";import"./VSelectionControl-Dg_MAgmr.js";import"./index-IJo9QhLB.js";import"./FSButtonEditIcon-CNeD6TKh.js";import"./FSButtonRemoveIcon-EQp--WvN.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-Cn1YkkGX.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:e}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:e}}});function h(t,p,m,e,l,O){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",h]]);y();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>C("clicked item")(t)})}},Kt=["Default"];var s,a,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(n=(a=i.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{i as Default,Kt as __namedExportsOrder,It as default};
