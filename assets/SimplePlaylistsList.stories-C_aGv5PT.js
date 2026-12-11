import{ac as c,R as d,ah as u,ai as S,m as f,ao as y,s as g}from"./iframe-CZvzSczF.js";import{_ as r}from"./FSSimpleList-B1h48Ugz.js";import{u as _}from"./usePlaylists-gNfKr3lI.js";import{a as L,b as F}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BiHuUjTd.js";import"./css-Cv83MFiy.js";import"./useBreakpoints-BcnbFaOV.js";import"./FSCol-CLCV9I-L.js";import"./FSLoader-D0ChSUP8.js";import"./useColors-DzcpmsPr.js";import"./color-GuHiTvfA.js";import"./elevation-BYBJa_Vl.js";import"./FSFadeOut-C99ml-C2.js";import"./FSSlideGroup-u5aTOqLa.js";import"./FSButtonNextIcon-Cw96oM8x.js";import"./FSButton-gCJcwfeu.js";import"./FSRouterLink-BnqjnATq.js";import"./FSText-B-7ceX49.js";import"./useSlots-BZcqdxTB.js";import"./FSSpan-DFQUkiZb.js";import"./FSIcon-ohhqx6-S.js";import"./VIcon-5EbARBDh.js";import"./size-C6G_bHus.js";import"./FSCard-DnwUEORs.js";import"./VProgressCircular-D893EAKF.js";import"./intersectionObserver-DO2P_26e.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BYECd1WJ.js";import"./index-mr02Il3N.js";import"./group-DlhtRY7A.js";import"./VSlideGroupItem-D0WTiW--.js";import"./FSSearchField-DRvyaJde.js";import"./FSTextField-C2_GoINw.js";import"./FSBaseField-DIOmbNTi.js";import"./useRules-BpTpQiaU.js";import"./VInput-BmH2EQHT.js";import"./transition-DUqF5qpf.js";import"./density-EQCME-3w.js";import"./VTextField-DurapDlO.js";import"./VField-B4539H_r.js";import"./VLabel-C5WE9YmI.js";import"./loader-hjFOKNTU.js";import"./VProgressLinear-LS8nH6tp.js";import"./anchor-Bk8QdqYZ.js";import"./rounded-DFOzOPj2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CL09IEWS.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Bfo5ZDnN.js";import"./props-CkbQL5BV.js";import"./FSImage-BQ3dRTwa.js";import"./FSImageUI-CiJJfBQH.js";import"./VImg-COb_6i_p.js";import"./useImages-C5lMg_Hh.js";import"./composableFactory-OjQdHFCp.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DFbyp-Af.js";import"./FSTile-DRzkZcdO.js";import"./FSCheckbox-5t9XETxu.js";import"./VCheckboxBtn-AKq8aaIf.js";import"./VSelectionControl-BzhLmjmj.js";import"./index-BCbvzlH2.js";import"./FSButtonEditIcon-BD-CN057.js";import"./FSButtonRemoveIcon-0CmJ9AJr.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-6GWDfMcs.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function h(t,p,m,s,l,O){return y(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",h]]);g();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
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
