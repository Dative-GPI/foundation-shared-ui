import{ag as c,R as d,ah as u,ai as S,m as f,ao as g,s as y}from"./iframe-CpDIKE2Z.js";import{_ as r}from"./FSSimpleList-DUY4Chpx.js";import{u as _}from"./usePlaylists-BUyY-NUj.js";import{a as L,b as F}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-D5S1YHua.js";import"./css-jWT5Crki.js";import"./useBreakpoints-DKl2tYbW.js";import"./FSCol-DM-J39u1.js";import"./FSLoader-aHYATYPz.js";import"./useColors-XCLOboem.js";import"./color-BSsA12K0.js";import"./elevation-DDQ2H167.js";import"./FSFadeOut-dwHSO3Y1.js";import"./FSSlideGroup-DT9QXq1I.js";import"./FSButtonNextIcon-nC_vWJfl.js";import"./FSButton-BBG0Vx0J.js";import"./FSRouterLink-Dks8Xst3.js";import"./FSText-BYQC3Ic2.js";import"./useSlots-DX8zQT0g.js";import"./FSSpan-BxheYAw6.js";import"./FSIcon-Cv5b5_mw.js";import"./VIcon-CmS8jMLd.js";import"./size-Ch-ygs-7.js";import"./FSCard-Ds5lcq4K.js";import"./VProgressCircular-C-2cwn3Q.js";import"./intersectionObserver-CXRPiDim.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-B0ZZC1ea.js";import"./index-DKawZ-AP.js";import"./group-Yu_s0qwh.js";import"./VSlideGroupItem-gfRf4CJu.js";import"./FSSearchField-BPic2_yk.js";import"./FSTextField-DEzcnsux.js";import"./FSBaseField-BBLEgP6r.js";import"./useRules-Br0PdBxG.js";import"./VInput-DIv0MFvC.js";import"./transition-BWXIfkkm.js";import"./density-mEOx1O6m.js";import"./VTextField-CsS79HoX.js";import"./VField-DSzqDrD-.js";import"./VLabel-BwzR5_FK.js";import"./loader-Cmx0CaYu.js";import"./VProgressLinear-EAA7Zgcm.js";import"./anchor-uh2kJOsq.js";import"./rounded-Bk_lWwAF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-LtlPQT8h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-D8nFqSiv.js";import"./props-CkbQL5BV.js";import"./FSImage-C1_XnftG.js";import"./FSImageUI-C90yUoFo.js";import"./VImg-B9p2f7Ku.js";import"./useImages-D551mR1G.js";import"./composableFactory-C6CCQpHC.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Cvd0PZst.js";import"./FSTile-B-vvMVH-.js";import"./FSCheckbox-EH6KnLE1.js";import"./VCheckboxBtn-C_Lj4QGL.js";import"./VSelectionControl-Dwtbqw4d.js";import"./index-wFYRIKRa.js";import"./FSButtonEditIcon-BsTQbXg7.js";import"./FSButtonRemoveIcon-dNAPQ6xg.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-B4Wi-r9c.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function h(t,p,m,s,l,O){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",h]]);y();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>C("clicked item")(t)})}},It=["Default"];var e,n,a;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(n=i.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};export{i as Default,It as __namedExportsOrder,xt as default};
