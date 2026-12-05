import{aa as c,Q as d,af as u,ag as S,m as f,am as g,a7 as y}from"./iframe-BEjr9Jrn.js";import{_ as r}from"./FSSimpleList-DrSamyP9.js";import{u as _}from"./usePlaylists-ZfnPIf2Q.js";import{a as L,b as F}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CidnvX9G.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./FSCol-MXFGcN6y.js";import"./FSLoader-DWQaxJ45.js";import"./useColors-DF2cp--9.js";import"./color-DkzM4BZK.js";import"./elevation-EwNqkIlJ.js";import"./FSFadeOut-CK84LcnF.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./VIcon-C5DkFJ4b.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSSearchField-D0cvsTY4.js";import"./FSTextField-DMUzqt8O.js";import"./FSBaseField-D1HAAoFt.js";import"./useRules-ChP5bpfu.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./transition-D5tC_p1s.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./density-B6Tx7dh6.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./anchor-C-uNoFhf.js";import"./rounded-kbkWuFJ2.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CrejH4xE.js";import"./forwardRefs-C-GTDzx5.js";import"./index-IKzGsZbb.js";import"./FSImage-BwBpNEE0.js";import"./FSImageUI-CDE9tAFa.js";import"./VImg-5iBLpJQd.js";import"./useImages-DbH4yEpM.js";import"./composableFactory-C0v9t0oI.js";import"./base-CmdGny12.js";import"./useAppAuthToken-ut9LZDA3.js";import"./FSTile-CVgqEW_4.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./index-CUDh5PNa.js";import"./FSButtonEditIcon-BxNwXj3z.js";import"./FSButtonRemoveIcon-C_Y-I-Iz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-BSGOteAu.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:e}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:e}}});function C(t,p,m,e,l,h){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",C]]);y();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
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
