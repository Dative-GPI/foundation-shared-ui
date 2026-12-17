import{af as c,R as d,ak as u,al as S,m as f,ar as y,s as g}from"./iframe-B2tmmtrZ.js";import{_ as o}from"./FSSimpleList-DhCKNDwJ.js";import{u as _}from"./usePlaylists-D4v_L7Yx.js";import{a as L,b as F}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-D6vQm9fv.js";import"./css-CxUcJr3i.js";import"./useBreakpoints-BgKkZEs2.js";import"./FSCol-BZAyVGY5.js";import"./FSLoader-BXQ5aJwA.js";import"./useColors-CjOonG2V.js";import"./color-e2DXD-Yc.js";import"./elevation-DWJKMoZ7.js";import"./FSFadeOut-Di6Qmclo.js";import"./FSSlideGroup-BTJPcOjB.js";import"./FSButtonNextIcon-CDmmtWzf.js";import"./FSButton-D42lPUoY.js";import"./FSRouterLink-DeouOJ8A.js";import"./FSText-CKBDuNBO.js";import"./useSlots-DjUAJY28.js";import"./FSSpan-TFmrMckI.js";import"./FSIcon-NesiT0Qb.js";import"./VIcon-CL07pHB2.js";import"./size-IRir-LdZ.js";import"./FSCard-DYwToATe.js";import"./VProgressCircular-B96aqRDH.js";import"./intersectionObserver-BrlPWFk0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CNkDJRUT.js";import"./index-D3lThSxs.js";import"./group-B7j21ldN.js";import"./VSlideGroupItem-C9jrYm6-.js";import"./FSSearchField-RcUmrG4u.js";import"./FSTextField-BBgF_lrl.js";import"./FSBaseField-53jy7ulj.js";import"./useRules-0auqTLxy.js";import"./VInput-BF5cV1lj.js";import"./transition-DaW3Ir8g.js";import"./density-B3qsT9f1.js";import"./VTextField-B3aleaPU.js";import"./VField-DbBXeuEM.js";import"./VLabel-Bp3pqAvw.js";import"./loader-SqxN3W3c.js";import"./VProgressLinear-D3TGtgUr.js";import"./anchor-Bog-mXrk.js";import"./rounded-B7yX6N47.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-BhzperQm.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C2k4QwqR.js";import"./props-CkbQL5BV.js";import"./FSImage-C5W0vTT8.js";import"./FSImageUI-DiODbibW.js";import"./VImg-Dvfij_oL.js";import"./useImages-BqPF1--l.js";import"./composableFactory-63nSY6qm.js";import"./base-CmdGny12.js";import"./useAppAuthToken-DaMCK_pC.js";import"./FSTile-BNHT3MDw.js";import"./FSCheckbox-x2EOW7iB.js";import"./VCheckboxBtn-BjqlMOF8.js";import"./VSelectionControl-DGtVOC7r.js";import"./index-D_wKekIb.js";import"./FSButtonEditIcon-BNsEMimc.js";import"./FSButtonRemoveIcon-CbK3V3D5.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-DQF4Nuhs.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:o},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:s}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:s}}});function k(t,p,m,s,l,O){return y(),S(o,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const r=u(P,[["render",k]]);g();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:r,tags:["autodocs"],argTypes:{...F([o],r),...L(r)}},i={render:t=>({components:{FSSimplePlaylistsList:r},setup(){return{args:t}},template:`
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
