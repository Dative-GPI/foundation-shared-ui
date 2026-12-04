import{aa as u,Q as l,ag as g,ah as d,m as S,an as O,a7 as f}from"./iframe-D8phHAxG.js";import{_ as o}from"./FSSimpleList-g31POumc.js";import{u as _}from"./useServiceAccountOrganisations-clJIECpl.js";import{a as v,b as A}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSCol-BbYZQNrG.js";import"./FSLoader-lKGC1SNL.js";import"./useColors-DVdtQ7FF.js";import"./color-B7y0ijVh.js";import"./elevation-HIVNgnQq.js";import"./FSFadeOut-PafrrtYq.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./FSButton-DWPN6ylZ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./useSlots-BbVg3zx4.js";import"./FSSpan-5deBeXaD.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DAUkZ3eS.js";import"./index-DjGoTPr7.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSSearchField-BpRDHPlC.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./transition-zBH6gLA1.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./anchor-CvqH9JUs.js";import"./rounded-ClCisKvx.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C-jEX435.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./VImg-D-mh1uH4.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./FSTile-v4On63MG.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSButtonEditIcon-Bd-U3rPh.js";import"./FSButtonRemoveIcon-Dx9veExD.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-CEp_TJuG.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:o},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:n}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:n}}});function F(t,e,m,n,c,C){return O(),d(o,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const r=g(L,[["render",F]]);f();const{action:h}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:r,tags:["autodocs"],argTypes:{...A([o],r),...v(r)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:r},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>h("clicked item")(t)})}},Kt=["Default"];var p,s,a;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSSimpleServiceAccountOrganisationsList },
    setup() {
      return { args };
    },
    template: \`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    \`,
  }),
  args: {
    tileProps: (item: any) => ({
      onClick: () => action("clicked item")(item),
    }),
  },
}`,...(a=(s=i.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{i as Default,Kt as __namedExportsOrder,It as default};
