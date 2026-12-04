import{af as l,Q as g,ag as S,ah as d,m as f,an as O,ao as v,a7 as _}from"./iframe-C6XcUpek.js";import{F as a}from"./FSSimpleList-Jo6jcF8s.js";import{u as A}from"./useServiceAccountOrganisations-DtkEsTZu.js";import{a as F,b as L}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSCol-D0cfG9wp.js";import"./FSLoader-CDG58GE4.js";import"./useColors-B7w7mNm3.js";import"./color-tFOZ4N26.js";import"./elevation-DRkgCbs_.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSText-ByvVNocT.js";import"./useSlots-q4jxVzfx.js";import"./FSSpan-CZVQP_Q4.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSSearchField-B6USTu7q.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./transition-CmB_j7Dq.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CuNRufVb.js";import"./FSImage-Cc8Ww-ib.js";import"./FSImageUI-CrzSCm_t.js";import"./VImg-CSoXHrHq.js";import"./useImages-CHsDi2xM.js";import"./composableFactory-DntcoiIk.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Ds4dwRmD.js";import"./FSTile-DhdCmAe-.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./index-V1uoEC5M.js";import"./FSButtonEditIcon-D_JkMlD-.js";import"./FSButtonRemoveIcon-C-Nw9Fhz.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-7AdV28L9.js";const C=l({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:a},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:r,getMany:e,fetching:n}=A();return g(()=>t.serviceAccountOrganisationFilters,()=>{e(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:r,fetching:n}}});function h(t,r,e,n,c,b){const u=O("FSSimpleList");return v(),d(u,f({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=S(C,[["render",h]]);_();const{action:k}=__STORYBOOK_MODULE_ACTIONS__,Kt={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...L([a],o),...F(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>k("clicked item")(t)})}},Nt=["Default"];var m,p,s;i.parameters={...i.parameters,docs:{...(m=i.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
