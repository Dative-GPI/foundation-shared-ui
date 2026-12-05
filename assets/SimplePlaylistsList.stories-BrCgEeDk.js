import{ag as c,R as d,ah as u,ai as S,m as f,ao as g,s as y}from"./iframe-BjKqRKjf.js";import{_ as r}from"./FSSimpleList-TE103bzL.js";import{u as _}from"./usePlaylists-BV1oede6.js";import{a as L,b as F}from"./properties-Bh9z9y1n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-db5Savue.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./FSCol-CCdNWctZ.js";import"./FSLoader-DTUki_Gf.js";import"./useColors-8Q79w0Aq.js";import"./color-DQV-D7Li.js";import"./elevation-hXkfG4lr.js";import"./FSFadeOut-rsE1CZRl.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSText-59EQn7HA.js";import"./useSlots-_VsQYTYt.js";import"./FSSpan-CptWd6s3.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./size-Dz1OuoDj.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-gFlpt_9Z.js";import"./index-DLxzKD-b.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSSearchField-BSh1OvWk.js";import"./FSTextField-pnRmGB5F.js";import"./FSBaseField-DhCOOgo7.js";import"./useRules-DJ48aKeo.js";import"./VTextField-Brq70SAH.js";import"./VField-Cj8DvyzI.js";import"./transition-DYJ_HvHG.js";import"./VLabel-CFp-shOv.js";import"./VInput-CHGPHqv7.js";import"./density-DFlYXXFG.js";import"./loader-CbmABDgj.js";import"./VProgressLinear-BhuvWe8g.js";import"./anchor-yCZ_Od4W.js";import"./rounded-ClhruRe4.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-p-48zu_S.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dx9YzAaq.js";import"./props-CkbQL5BV.js";import"./FSImage-B9T_qZBL.js";import"./FSImageUI-DGWvu9yq.js";import"./VImg-C0lXfi3g.js";import"./useImages-1z37qfA6.js";import"./composableFactory-Ej_dOVWv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CswtcN0c.js";import"./FSTile-DHzC5DWt.js";import"./FSCheckbox-Dpwr0o8F.js";import"./VCheckboxBtn-DMPd840T.js";import"./VSelectionControl-CGZPy1gn.js";import"./index-7YoCBqbs.js";import"./FSButtonEditIcon-CpseaY0-.js";import"./FSButtonRemoveIcon-BD2YPzNf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-B33pfLFc.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function h(t,p,m,s,l,O){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",h]]);y();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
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
