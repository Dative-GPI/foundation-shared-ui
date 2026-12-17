import{ag as c,K as d,al as u,am as S,m as f,as as g,s as y}from"./iframe-CHdT1Dsh.js";import{_ as r}from"./FSSimpleList-Bae_DNwH.js";import{u as _}from"./usePlaylists-DXV_Ne4F.js";import{a as L,b as F}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-C4Mzg3R8.js";import"./css-D4F6Be9X.js";import"./useBreakpoints-DPNULOQ8.js";import"./FSCol-TykoByYv.js";import"./FSLoader-DV8SqFEO.js";import"./useColors-DcO9tLdB.js";import"./color-DRFkTEW5.js";import"./elevation-CjaLGctB.js";import"./FSFadeOut-CmTR45D5.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSRouterLink-5wM8jwoh.js";import"./FSText-jkujOz3O.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSSpan-DOgtGiXg.js";import"./FSIcon-CVpC2YIh.js";import"./VIcon-B6j4Vz2Z.js";import"./size-BDsGud4c.js";import"./FSCard-DR1Ecsgv.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./anchor-B4n-pRPM.js";import"./rounded-CgkkBhiK.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Ddjv852W.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSImage-kKxsDbsz.js";import"./FSImageUI-BHkqOv6Q.js";import"./VImg-yNZvnhdu.js";import"./useImages-Bope4cdv.js";import"./composableFactory-CYU2rHlA.js";import"./base-CmdGny12.js";import"./useAppAuthToken-C2N_n-UB.js";import"./FSTile-DvZdVBom.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./index-YDQUipiA.js";import"./FSButtonEditIcon-CRj9AKZN.js";import"./FSButtonRemoveIcon-yDLStLYp.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-MBHtFBH9.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function C(t,p,m,s,l,h){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",C]]);y();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>O("clicked item")(t)})}},Nt=["Default"];var e,n,a;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(a=(n=i.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};export{i as Default,Nt as __namedExportsOrder,It as default};
