import{ac as u,Q as l,ah as g,ai as d,m as S,ao as O,a9 as f}from"./iframe-gJb_tfno.js";import{_ as r}from"./FSSimpleList-CxhcDT-e.js";import{u as _}from"./useServiceAccountOrganisations--hgIu1WX.js";import{a as v,b as A}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-INmIKFdh.js";import"./css-SmRiKhXQ.js";import"./useBreakpoints-DqD-EefS.js";import"./FSCol-CRfJNEao.js";import"./FSLoader-DKJYbotu.js";import"./useColors-Vs2IEe9j.js";import"./color-BISg-wJ0.js";import"./elevation-BemG7pDp.js";import"./FSFadeOut-Ry7pW9yW.js";import"./FSSlideGroup-CRdCUwSj.js";import"./FSButtonNextIcon-kUhkKSYP.js";import"./FSButton-DnvorPLM.js";import"./FSRouterLink-CFF_QY12.js";import"./FSText-BnJiFy9S.js";import"./useSlots-CBOFDV7Z.js";import"./FSSpan-aX1ONj3t.js";import"./FSIcon-B3gFqD9v.js";import"./VIcon-C4B1HlwY.js";import"./size-DClJ0Y2o.js";import"./FSCard-BptRxQKu.js";import"./VProgressCircular-Cb6PuPBj.js";import"./intersectionObserver-84nt5_EF.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-hB7nw8oN.js";import"./index-CDgzm9bu.js";import"./group-BiQ6MY7f.js";import"./VSlideGroupItem-u7UAX1Sr.js";import"./FSSearchField-MRB-Ynd4.js";import"./FSTextField-DHo1n3FT.js";import"./FSBaseField-BlPpywY8.js";import"./useRules-x0QjY4Q1.js";import"./VTextField-CE881Uh_.js";import"./VField-XEOCs5z3.js";import"./transition-Cn4y-kzG.js";import"./VLabel-Csx90f7h.js";import"./VInput-wAcnv9jX.js";import"./density-idTtANSd.js";import"./loader-BQgnoBI3.js";import"./VProgressLinear-BO9FluKC.js";import"./anchor-CHd9m5zH.js";import"./rounded-NYfqmRVi.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-Cc9yRZlY.js";import"./forwardRefs-C-GTDzx5.js";import"./index-B3ZgTeAF.js";import"./FSImage-CQlDy3z7.js";import"./FSImageUI-B_tgWAxU.js";import"./VImg-C135ON4i.js";import"./useImages-z_EXNm9S.js";import"./composableFactory-DEM1qMGh.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BJSo7W7H.js";import"./FSTile-CMFUa2S1.js";import"./FSCheckbox-DIpcimJN.js";import"./VCheckboxBtn-BO0NagNC.js";import"./VSelectionControl-Cny4pj_Z.js";import"./index-CDlFKbNm.js";import"./FSButtonEditIcon-C5GXI0d_.js";import"./FSButtonRemoveIcon-B1XIjgSf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-0_LGUNaf.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:r},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,C){return O(),d(r,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=g(L,[["render",F]]);f();const{action:h}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...A([r],o),...v(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>h("clicked item")(t)})}},Kt=["Default"];var n,s,a;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
