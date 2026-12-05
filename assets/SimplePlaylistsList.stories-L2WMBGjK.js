import{ac as c,Q as d,ah as u,ai as S,m as f,ao as y,a9 as g}from"./iframe-ExwPJFd7.js";import{_ as r}from"./FSSimpleList-njMzPL0v.js";import{u as _}from"./usePlaylists-B5bD-5_g.js";import{a as L,b as F}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BDUIMMGj.js";import"./css-B2WhetwD.js";import"./useBreakpoints-Doc62VyH.js";import"./FSCol-OvhJ4lbn.js";import"./FSLoader-2kEgpA0f.js";import"./useColors-Chewymdx.js";import"./color-BTrFAm3n.js";import"./elevation-Cr9IrqMl.js";import"./FSFadeOut-9gCNiGmc.js";import"./FSSlideGroup-Be1ARMtc.js";import"./FSButtonNextIcon-DwYXRehP.js";import"./FSButton-CrfX37jn.js";import"./FSRouterLink-BeiiLHHl.js";import"./FSText-XDVhCmI3.js";import"./useSlots-fL82tTrx.js";import"./FSSpan-DbrC5Ip0.js";import"./FSIcon-DO5Y-l8O.js";import"./VIcon-CxQ2aFm1.js";import"./size-Cb5ANOj1.js";import"./FSCard-Bl0ku44n.js";import"./VProgressCircular-B7p8wHzs.js";import"./intersectionObserver-CkC2d8G6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BY65HxHy.js";import"./index-2AM6l_Cl.js";import"./group-CFhWssG4.js";import"./VSlideGroupItem-Dv08ob8y.js";import"./FSSearchField-CC6iJC7p.js";import"./FSTextField-YHYXlvvx.js";import"./FSBaseField-CVvc-bdr.js";import"./useRules-C2TFlXxS.js";import"./VTextField-C0CUnwWL.js";import"./VField-DYM9v5Ru.js";import"./transition-1lzuOnyA.js";import"./VLabel-WTQkzZ0o.js";import"./VInput-BlUYXqLm.js";import"./density-U1A_NptW.js";import"./loader-CO1PgCbT.js";import"./VProgressLinear-23O4EKdj.js";import"./anchor-BoHI9Jfw.js";import"./rounded-DnMIT-T1.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-FPpERqd3.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbazAI_w.js";import"./FSImage-DmNPMN2d.js";import"./FSImageUI-ByJHvqQX.js";import"./VImg-BIfO0Exd.js";import"./useImages-5ri6TyT5.js";import"./composableFactory-AS1QxYzf.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DpUmSv3d.js";import"./FSTile-DGlXpRuG.js";import"./FSCheckbox-49XB8l2y.js";import"./VCheckboxBtn-0ZFH43IT.js";import"./VSelectionControl-Gln509u9.js";import"./index-BV6ewYxl.js";import"./FSButtonEditIcon-B9bw7rYm.js";import"./FSButtonRemoveIcon-B8VSQ_Z4.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-7BrNhPTl.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:e}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:e}}});function h(t,p,m,e,l,O){return y(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",h]]);g();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>C("clicked item")(t)})}},It=["Default"];var s,a,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(n=(a=i.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{i as Default,It as __namedExportsOrder,xt as default};
