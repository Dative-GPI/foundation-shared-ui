import{aa as c,Q as d,af as u,ag as S,m as f,am as g,a7 as y}from"./iframe-ppFgzJ8E.js";import{_ as r}from"./FSSimpleList-yU6dp0mQ.js";import{u as _}from"./usePlaylists-CctJNCHg.js";import{a as L,b as F}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Bpg41V8x.js";import"./css-ByeDdacI.js";import"./useBreakpoints-B_r3QWd7.js";import"./FSCol-DCWHRCug.js";import"./FSLoader-iWozeFrY.js";import"./useColors-D7kjvMUA.js";import"./color-DqIjgtG9.js";import"./elevation-CCrZPlNS.js";import"./FSFadeOut-C4fP6hv8.js";import"./FSSlideGroup-BuO7IA2l.js";import"./FSButtonNextIcon-Cg-brLbu.js";import"./FSButton-1w0FEPc7.js";import"./FSRouterLink-BtdQPii8.js";import"./FSText-DkBOd410.js";import"./useSlots-BTEAcmOX.js";import"./FSSpan-625qdm_i.js";import"./FSIcon-DepzVkr4.js";import"./VIcon-D_8kZPtG.js";import"./size-CHQVpzsu.js";import"./FSCard-Dl9topPq.js";import"./VProgressCircular-Cf6KGA9m.js";import"./intersectionObserver-jaWODp6l.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-EuKzLccE.js";import"./index-Dn5VVAVP.js";import"./group-DPMxKbdl.js";import"./VSlideGroupItem-CBFj4-Ir.js";import"./FSSearchField-CI4wCwYZ.js";import"./FSTextField-Bf3Wpsgd.js";import"./FSBaseField-p4otrOET.js";import"./useRules-DEqXviGL.js";import"./VTextField-CUKzQZlX.js";import"./VField-Bvf6H-ad.js";import"./transition-D2-Y7a0H.js";import"./VLabel-XtXR-qQO.js";import"./VInput-DjaPfJEa.js";import"./density-CUsFU21N.js";import"./loader-CFs4RR7k.js";import"./VProgressLinear-BBGIhbOm.js";import"./anchor-sqiP4xta.js";import"./rounded-CLFqG-lF.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CXuLbqar.js";import"./forwardRefs-C-GTDzx5.js";import"./index-tCUyo4De.js";import"./FSImage-BYIU6o3J.js";import"./FSImageUI-BFY6g4J_.js";import"./VImg-BEsNtKHl.js";import"./useImages-Bit_wbEp.js";import"./composableFactory-Ev4AdjbI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Bzeu1ZjG.js";import"./FSTile-Bh-X4yMz.js";import"./FSCheckbox-CCBI43xJ.js";import"./VCheckboxBtn-DtyNkNJt.js";import"./VSelectionControl-BTYeWk_v.js";import"./index-B5RYUIZG.js";import"./FSButtonEditIcon-BRNC9l5M.js";import"./FSButtonRemoveIcon-B3kqsAE7.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-B4hAk7v1.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:e}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:e}}});function C(t,p,m,e,l,h){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",C]]);y();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
      <FSSimplePlaylistsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>O("clicked item")(t)})}},It=["Default"];var s,a,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
