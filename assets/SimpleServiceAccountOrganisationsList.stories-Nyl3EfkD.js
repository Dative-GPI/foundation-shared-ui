import{ah as u,K as l,am as g,an as d,m as S,at as O,s as f}from"./iframe-t61Uw_wq.js";import{_ as o}from"./FSSimpleList-BfvkacS6.js";import{u as _}from"./useServiceAccountOrganisations-DZPL44hH.js";import{a as v,b as A}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-COLt22nu.js";import"./css-BSHvCbFd.js";import"./useBreakpoints-DEqbQhD1.js";import"./FSCol-Cd028VgW.js";import"./FSLoader-CASZ-SRY.js";import"./useColors-CDZmJYrK.js";import"./color-DRizlGtg.js";import"./elevation-COjrnQjq.js";import"./FSFadeOut-BdgjL3bs.js";import"./FSSlideGroup-CkLQ8SWJ.js";import"./FSButtonNextIcon-D6KIHzEd.js";import"./FSButton-CuKpbHj0.js";import"./FSRouterLink-DfAU4slr.js";import"./FSText-nVm17Fai.js";import"./useSlots-BDyDb83v.js";import"./useTextFonts-DIJATcgw.js";import"./FSSpan-USu0kJ9F.js";import"./FSIcon-CIeoubGq.js";import"./VIcon-DVtzRvqD.js";import"./size-lrvAa6yI.js";import"./FSCard-XBZ6n8AG.js";import"./VProgressCircular-BXss7C5q.js";import"./intersectionObserver-Bn79pqEF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-rQ0DyBH6.js";import"./index-DlWtMRhC.js";import"./group-BwPnzogi.js";import"./VSlideGroupItem-OlFGuZuL.js";import"./FSSearchField-C5wJ3yoM.js";import"./FSTextField-Chtw2UzX.js";import"./FSBaseField-DASBNasu.js";import"./useRules-DlGsDjNf.js";import"./VInput-DKV57nUl.js";import"./transition-BL3NSQLF.js";import"./density-CJGqlnF4.js";import"./VTextField-Bw1vqHYz.js";import"./VField-BfbaBJ6V.js";import"./VLabel-i9L2j_qj.js";import"./loader-3Y0HeGI9.js";import"./VProgressLinear-6tes4scm.js";import"./anchor-CTQBcaU-.js";import"./rounded-XVC80URW.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-ByhRhdAi.js";import"./forwardRefs-C-GTDzx5.js";import"./index-r4WpFvsW.js";import"./props-CkbQL5BV.js";import"./FSImage-C8lmoOO8.js";import"./FSImageUI-CU1QrsmH.js";import"./VImg-Bc5hCEoO.js";import"./useImages-93pTM8DN.js";import"./composableFactory-BtcDWE_P.js";import"./base-CmdGny12.js";import"./useAppAuthToken-Dw18k__y.js";import"./FSTile-CXNGKlY2.js";import"./FSCheckbox-MPdFe-gI.js";import"./VCheckboxBtn-4I_1B30u.js";import"./VSelectionControl-D1W_uZvc.js";import"./index-KQFaR_ET.js";import"./FSButtonEditIcon-GQlqq-PE.js";import"./FSButtonRemoveIcon-C_uxllRj.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Bxw_7ynF.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:o},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,C){return O(),d(o,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const r=g(L,[["render",F]]);f();const{action:h}=__STORYBOOK_MODULE_ACTIONS__,Nt={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:r,tags:["autodocs"],argTypes:{...A([o],r),...v(r)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:r},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>h("clicked item")(t)})}},Rt=["Default"];var n,s,a;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(a=(s=i.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{i as Default,Rt as __namedExportsOrder,Nt as default};
