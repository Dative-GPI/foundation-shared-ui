import{ad as l,Q as S,ae as d,af as g,m as f,al as O,am as v,a6 as _}from"./iframe-DGrE3sco.js";import{F as a}from"./FSSimpleList-MBRoKDUy.js";import{u as A}from"./useServiceAccountOrganisations-BVhafl2R.js";import{a as F,b as L}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./FSCol-B4lut_Yk.js";import"./FSLoader-ofnKdx29.js";import"./useColors-aktergZq.js";import"./color-DsfGJZ6Z.js";import"./elevation-B7lIuU2x.js";import"./FSFadeOut-jZUJ09kn.js";import"./FSSlideGroup-4ok6jlZD.js";import"./FSButtonNextIcon-DNnEGI8p.js";import"./FSButton-CtM9feb2.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSText-DPNvdYH1.js";import"./useSlots-C5a0tuM-.js";import"./FSSpan-C9ZQ8dZv.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./VSlideGroup-BCMsx4se.js";import"./index-CWwdxThY.js";import"./group-nORMLEI4.js";import"./VSlideGroupItem-BvmhvPWw.js";import"./FSSearchField-Gs5Bsysy.js";import"./FSTextField-BMvfRZ8P.js";import"./FSBaseField-D_dO2cBO.js";import"./useRules-C5gkZ8R5.js";import"./VTextField-YwKa6Hf1.js";import"./VField-wPiBzKt3.js";import"./transition-lEJicoeG.js";import"./VLabel-DEzKMAP_.js";import"./VInput-CmJbNFlQ.js";import"./density-DyGLdfAA.js";import"./loader-C9-5g6D5.js";import"./VProgressLinear-C-aZ_95_.js";import"./anchor-DhP_U-tY.js";import"./rounded-D6dLEKrX.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DUeChZyb.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CWr6aFMC.js";import"./FSImage-BgUtvRc0.js";import"./FSImageUI-rzHXHdpm.js";import"./VImg-DHf39lJ6.js";import"./useImages-NJ5T1qis.js";import"./composableFactory-B8Qo0fHg.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CTciF7P2.js";import"./FSTile-CW1_cCT1.js";import"./FSCheckbox-CgqEEmTd.js";import"./VCheckboxBtn-BYMn3TcE.js";import"./VSelectionControl-C6Fjdpdq.js";import"./index-BzPQW7Tv.js";import"./FSButtonEditIcon-BmoMNA4H.js";import"./FSButtonRemoveIcon-DFMf7mhO.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C4ijpkyU.js";const C=l({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:a},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:r,getMany:e,fetching:m}=A();return S(()=>t.serviceAccountOrganisationFilters,()=>{e(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:r,fetching:m}}});function h(t,r,e,m,c,b){const u=O("FSSimpleList");return v(),g(u,f({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=d(C,[["render",h]]);_();const{action:k}=__STORYBOOK_MODULE_ACTIONS__,Kt={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...L([a],o),...F(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>k("clicked item")(t)})}},Nt=["Default"];var n,p,s;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(p=i.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};export{i as Default,Nt as __namedExportsOrder,Kt as default};
