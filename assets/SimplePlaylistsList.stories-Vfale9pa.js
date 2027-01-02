import{ai as c,K as d,an as u,ao as S,m as f,au as y,s as g}from"./iframe-BNPwdpDM.js";import{_ as r}from"./FSSimpleList-D6UNg4N3.js";import{u as _}from"./usePlaylists-Bt2T7-tn.js";import{a as L,b as F}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C7DTK866.js";import"./css-Cp3D1Kes.js";import"./useBreakpoints-eb6EQl02.js";import"./FSCol-XFdQJ_Q2.js";import"./FSLoader-96bOnEed.js";import"./useColors-E_Q6oA-h.js";import"./color-B_cOBvLL.js";import"./elevation-BRAlpqDz.js";import"./FSFadeOut-h6KMK7YX.js";import"./FSSlideGroup-BjmCFoRA.js";import"./FSButtonNextIcon-DvxUUNiT.js";import"./FSButton-If7Tyrs8.js";import"./FSRouterLink-CAS2BZex.js";import"./FSText-DeWK1YgR.js";import"./useSlots-CDldhK88.js";import"./useTextFonts-DqeYydHx.js";import"./FSSpan-BkweY3rZ.js";import"./FSIcon-jVq2Stqv.js";import"./VIcon-0fn6ndsg.js";import"./size-CCpC8Yt6.js";import"./FSCard-DPHiPHiA.js";import"./VProgressCircular-I90Uds2h.js";import"./intersectionObserver-DbuePb3W.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Bx_-m0Uy.js";import"./index-u4cVXQkS.js";import"./group-BzeQckm9.js";import"./VSlideGroupItem-Bv3I-MVg.js";import"./FSSearchField-BnPGKEgP.js";import"./FSTextField-DppCt1gR.js";import"./FSBaseField-CB9ixHq7.js";import"./useRules-BaEZxeq_.js";import"./VInput-VadDcZ20.js";import"./transition-cS2hT4Jz.js";import"./density-DodmD8N_.js";import"./VTextField-DuYO7Ppd.js";import"./VField-DHfBhLTe.js";import"./VLabel-BN-VgCSR.js";import"./loader-B8cja14h.js";import"./VProgressLinear-uamv-jB8.js";import"./location-DlS8qjy2.js";import"./anchor-BBlCQvvs.js";import"./rounded-BrsMGifT.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BqwWm-1I.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bj9wjnnV.js";import"./props-CkbQL5BV.js";import"./FSImage-DW05nNj5.js";import"./FSImageUI-C08dBthv.js";import"./useEagerImages-B3jaR1SU.js";import"./VImg-Bfop3LBs.js";import"./useImages-BNLy8nZA.js";import"./composableFactory-C01m8vwd.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DuBWOfJp.js";import"./FSTile-DJ8BdkwN.js";import"./FSCheckbox-CnCGcvLm.js";import"./VCheckboxBtn-DxDKkZ8f.js";import"./VSelectionControl-Cc43_J2B.js";import"./index-CW-9kUM4.js";import"./FSButtonEditIcon-Ca94Fb9y.js";import"./FSButtonRemoveIcon-hFjERp6M.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-OzpwsVx8.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function C(t,p,m,s,l,h){return y(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",C]]);g();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,Rt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>O("clicked item")(t)})}},Ut=["Default"];var e,n,a;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(n=i.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};export{i as Default,Ut as __namedExportsOrder,Rt as default};
