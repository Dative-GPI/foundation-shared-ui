import{aa as d,Q as u,ag as S,ah as f,m as g,an as y,ao as _,a7 as L}from"./iframe-BaLUPea1.js";import{F as a}from"./FSSimpleList-0CcRB14L.js";import{u as F}from"./usePlaylists-BoNiSds_.js";import{a as P,b as C}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSCol-dFQJg_tX.js";import"./FSLoader-BCE0Ug7E.js";import"./useColors-DQuKylj3.js";import"./color-Dswuju6C.js";import"./elevation-C_ATaTfY.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSSearchField-tpedk0Tb.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./transition-BGx4dyRK.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./density-BO_3Fu6Z.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./anchor-B2pFNVeY.js";import"./rounded-BmqS52hG.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-hogOzKZg.js";import"./forwardRefs-C-GTDzx5.js";import"./index-5jHbMU5G.js";import"./FSImage-BsYeGg4-.js";import"./FSImageUI-ve9H5vtU.js";import"./VImg-CDlrZXeL.js";import"./useImages-BAwD4oDa.js";import"./composableFactory-BGKFFg4n.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaYE9mXo.js";import"./FSTile-s91BNRLz.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSButtonEditIcon-dUcwYEq_.js";import"./FSButtonRemoveIcon-okSsvjVm.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-D7_ACz97.js";const h=d({name:"FSSimplePlaylistsList",components:{FSSimpleList:a},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:r,getMany:p,fetching:m}=F();return u(()=>t.playlistFilters,()=>{p(t.playlistFilters)},{immediate:!0}),{playlists:r,fetching:m}}});function O(t,r,p,m,l,b){const c=y("FSSimpleList");return _(),f(c,g({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=S(h,[["render",O]]);L();const{action:k}=__STORYBOOK_MODULE_ACTIONS__,Kt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...C([a],o),...P(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>k("clicked item")(t)})}},Nt=["Default"];var e,s,n;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(n=(s=i.parameters)==null?void 0:s.docs)==null?void 0:n.source}}};export{i as Default,Nt as __namedExportsOrder,Kt as default};
