import{ag as u,R as l,ah as g,ai as d,m as S,ao as O,s as f}from"./iframe-Duwswhw1.js";import{_ as r}from"./FSSimpleList-27nZYqMM.js";import{u as _}from"./useServiceAccountOrganisations-itO-8P_8.js";import{a as v,b as A}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-CyEp6LcL.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./FSCol-BiSBu27b.js";import"./FSLoader-DqV7sbr1.js";import"./useColors-DsH6avu4.js";import"./color-BQIPoXNI.js";import"./elevation-DG6H6SV0.js";import"./FSFadeOut-TZ1GTwgC.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSSearchField-CfaVm4xW.js";import"./FSTextField-Bt1M9K3Q.js";import"./FSBaseField-BIvkxBA2.js";import"./useRules-CDOpGWQI.js";import"./VInput-D4JaZ_2l.js";import"./transition-v4NxO7R3.js";import"./density-CNnMn6h2.js";import"./VTextField-BJSFXvCP.js";import"./VField-0Gtt-igz.js";import"./VLabel-CeWYnHPz.js";import"./loader-DcvH1mj6.js";import"./VProgressLinear-LKwOrG7Q.js";import"./anchor-rHcz60c2.js";import"./rounded-DVdwWEfm.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-B4tgowIR.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BMb19Gtn.js";import"./props-CkbQL5BV.js";import"./FSImage-CspKCZ63.js";import"./FSImageUI-DhqJa9Xj.js";import"./VImg-rfkyEeN7.js";import"./useImages-DtU1Qufr.js";import"./composableFactory-BqeNWlJv.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CcjkZDRp.js";import"./FSTile-CmJ6mmh5.js";import"./FSCheckbox-uHHks2Mg.js";import"./VCheckboxBtn-Bf4DE2oz.js";import"./VSelectionControl-CoYpBZ7f.js";import"./index-SRdjOBjP.js";import"./FSButtonEditIcon-DscjfKSX.js";import"./FSButtonRemoveIcon-CxoHeBvf.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DedxH9DQ.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:r},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,C){return O(),d(r,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=g(L,[["render",F]]);f();const{action:h}=__STORYBOOK_MODULE_ACTIONS__,It={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...A([r],o),...v(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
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
