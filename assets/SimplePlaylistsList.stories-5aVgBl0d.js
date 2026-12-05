import{aa as c,Q as d,af as u,ag as S,m as f,am as g,a7 as y}from"./iframe-BLABslcA.js";import{_ as r}from"./FSSimpleList-Dbc4StdB.js";import{u as _}from"./usePlaylists-C2TXzRJI.js";import{a as L,b as F}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-BXWANU1p.js";import"./css-BShYoEb2.js";import"./useBreakpoints-DEKJD3yG.js";import"./FSCol-DiPaTAkA.js";import"./FSLoader-BTkQBooF.js";import"./useColors-B_RR8NxV.js";import"./color-B0QKD4bL.js";import"./elevation-B8Ao1zoo.js";import"./FSFadeOut-B7T5XVc4.js";import"./FSSlideGroup-BG_ScbV-.js";import"./FSButtonNextIcon-BOOOOT1p.js";import"./FSButton-lJqBl8o6.js";import"./FSRouterLink-BNi9GFNO.js";import"./FSText-D647Is6L.js";import"./useSlots-o1z9LVjW.js";import"./FSSpan-C-67PSUF.js";import"./FSIcon-DohsfEt7.js";import"./VIcon-GTk-gYnb.js";import"./size-NJfOwu-k.js";import"./FSCard-CHBr1EHn.js";import"./VProgressCircular-CxhHH9LR.js";import"./intersectionObserver-BeJaePnW.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CvefnJKy.js";import"./index-bkX_RLxa.js";import"./group-CUNb5ZcD.js";import"./VSlideGroupItem-C6ci6kMA.js";import"./FSSearchField-BQfvw5o0.js";import"./FSTextField-Cm5COgPR.js";import"./FSBaseField-SWgEGULj.js";import"./useRules-u74hfuQ2.js";import"./VTextField-BGkPUZXz.js";import"./VField-CM1lz4sd.js";import"./transition-CNQ9Vglj.js";import"./VLabel-LUv6YQrx.js";import"./VInput-L9ZyA0n9.js";import"./density-C8-U44e3.js";import"./loader-2NQ5w6tM.js";import"./VProgressLinear-DbY5UScF.js";import"./anchor-BJnWncwy.js";import"./rounded-COCIalTU.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CFkVDe4h.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CBT8kLnQ.js";import"./FSImage-gGBGy6Oy.js";import"./FSImageUI-C4OUSJN6.js";import"./VImg-Gu8ZvylG.js";import"./useImages-DNnGH9DP.js";import"./composableFactory-CwtsEmWU.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BebDCnCr.js";import"./FSTile-CRjjG7r7.js";import"./FSCheckbox-Cq08HnBr.js";import"./VCheckboxBtn-H3vzT63d.js";import"./VSelectionControl-CvhkjUWg.js";import"./index-ImEa95Qn.js";import"./FSButtonEditIcon-CDHhBFv-.js";import"./FSButtonRemoveIcon-DqSfeFSO.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./base-CPR7AnGy.js";const P=c({name:"FSSimplePlaylistsList",components:{FSSimpleList:r},props:{playlistFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:p,getMany:m,fetching:e}=_();return d(()=>t.playlistFilters,()=>{m(t.playlistFilters)},{immediate:!0}),{playlists:p,fetching:e}}});function C(t,p,m,e,l,h){return g(),S(r,f({items:t.playlists,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=u(P,[["render",C]]);y();const{action:O}=__STORYBOOK_MODULE_ACTIONS__,xt={title:"Core/Components/Lists/Simple Lists/SimplePLaylistsList",component:o,tags:["autodocs"],argTypes:{...F([r],o),...L(o)}},i={render:t=>({components:{FSSimplePlaylistsList:o},setup(){return{args:t}},template:`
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
