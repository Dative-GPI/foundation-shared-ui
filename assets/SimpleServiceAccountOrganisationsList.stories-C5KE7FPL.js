import{ag as u,Q as l,ah as g,ai as d,m as S,ao as O,a9 as f}from"./iframe-CTGJ999y.js";import{_ as r}from"./FSSimpleList-BqhaF6FH.js";import{u as _}from"./useServiceAccountOrganisations-DOKsiv4b.js";import{a as v,b as A}from"./properties-Bh9z9y1n.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CLxBRoty.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./FSCol-CyzNIZtc.js";import"./FSLoader-ByKUGuPb.js";import"./useColors-DMbWQhWE.js";import"./color-CrtKpKh_.js";import"./elevation-CHOzWQ59.js";import"./FSFadeOut-DyhT_Iqj.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./useSlots-Ddz-sUtT.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSSearchField-CYopNG-l.js";import"./FSTextField-seKhnypE.js";import"./FSBaseField-BiDNsAMQ.js";import"./useRules-CErDn-1w.js";import"./VTextField-sq3WGqSj.js";import"./VField-L6T5yIEm.js";import"./transition-tS_9Udhu.js";import"./VLabel-mndI3ltD.js";import"./VInput-OrlgBXV-.js";import"./density-DuAIjBIs.js";import"./loader-C4YuPl3o.js";import"./VProgressLinear-Dsi52Kp0.js";import"./anchor-DfzNPNkh.js";import"./rounded-D3Z7T7lV.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C1DMMsgz.js";import"./props-CkbQL5BV.js";import"./FSImage-DyhxPlNJ.js";import"./FSImageUI-BpqK-xlQ.js";import"./VImg-BhO_DhkL.js";import"./useImages-EUeAn5Qw.js";import"./composableFactory-BKJ4MQ5N.js";import"./base-CmdGny12.js";import"./useAppAuthToken-SNj9OxyH.js";import"./FSTile-DfI_ct_d.js";import"./FSCheckbox-C_wQJrZ5.js";import"./VCheckboxBtn-D2N3aDfz.js";import"./VSelectionControl-DRGMBADs.js";import"./index-B-ZQox0K.js";import"./FSButtonEditIcon-BYFRo9f8.js";import"./FSButtonRemoveIcon-DI9QPQrh.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-zvXfQ6fG.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:r},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,C){return O(),d(r,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=g(L,[["render",F]]);f();const{action:h}=__STORYBOOK_MODULE_ACTIONS__,Kt={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...A([r],o),...v(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>h("clicked item")(t)})}},Nt=["Default"];var n,s,a;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(a=(s=i.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{i as Default,Nt as __namedExportsOrder,Kt as default};
