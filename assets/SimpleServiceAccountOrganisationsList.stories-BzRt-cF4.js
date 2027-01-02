import{ai as u,K as l,an as g,ao as d,m as S,au as O,s as f}from"./iframe-BZsqeLBb.js";import{_ as r}from"./FSSimpleList-DD5pNHO-.js";import{u as _}from"./useServiceAccountOrganisations-b13UG4jr.js";import{a as v,b as A}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-vPS4VLa_.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./FSCol-8MuK0pJp.js";import"./FSLoader-BpOhitlN.js";import"./useColors-DeJ_VLVt.js";import"./color-BCnpn5Lp.js";import"./elevation-Bw2bGvmO.js";import"./FSFadeOut-B8tReZZ5.js";import"./FSSlideGroup-CfcnLteQ.js";import"./FSButtonNextIcon-DTh2JNMQ.js";import"./FSButton-2XzYpCLq.js";import"./FSRouterLink-CMJTjIuI.js";import"./FSText-DdvOEDfn.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";import"./FSSpan-DTzyEGSz.js";import"./FSIcon-DWZ01_in.js";import"./VIcon-Ca1xMDHy.js";import"./size-CEsXzqhL.js";import"./FSCard-CncrDUIk.js";import"./VProgressCircular-D8NyXSEG.js";import"./intersectionObserver-jHE1q2RO.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-3QKz2dsJ.js";import"./index-CcIoK1Hz.js";import"./group-Demk1ZbX.js";import"./VSlideGroupItem-B71HIYuE.js";import"./FSSearchField-YGR9fB_t.js";import"./FSTextField-Bt2jfAa6.js";import"./FSBaseField-DwKxgV5T.js";import"./useRules-plm0XYDq.js";import"./VInput-BjY9aN0e.js";import"./transition-C0CBrYGi.js";import"./density-C-i1mD14.js";import"./VTextField-EE_lZaEZ.js";import"./VField-CPRkHaRD.js";import"./VLabel-C_FSsjRk.js";import"./loader-CKAm4r3_.js";import"./VProgressLinear-CxtYgJI1.js";import"./location-BN9TxDKT.js";import"./anchor-Pf-q7_ka.js";import"./rounded-CFzkBKl-.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D4zO_1do.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CZwCX5d2.js";import"./props-CkbQL5BV.js";import"./FSImage-DBzHUe-e.js";import"./FSImageUI-CuY6qEyF.js";import"./useEagerImages-av7ABuOg.js";import"./VImg-BIJCW5vd.js";import"./useImages-CtnURD3T.js";import"./composableFactory-BIR6QH2K.js";import"./base-CmdGny12.js";import"./useAppAuthToken-tkfzcn-n.js";import"./FSTile-CrSdrGDx.js";import"./FSCheckbox-DMLQo9QW.js";import"./VCheckboxBtn-deBcOVCS.js";import"./VSelectionControl-Dch71dLt.js";import"./index-vtpbm-lE.js";import"./FSButtonEditIcon-C2q82p26.js";import"./FSButtonRemoveIcon-hG9j2x7q.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Brf6TVDP.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:r},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,h){return O(),d(r,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const o=g(L,[["render",F]]);f();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,Ut={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:o,tags:["autodocs"],argTypes:{...A([r],o),...v(o)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:o},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>C("clicked item")(t)})}},Yt=["Default"];var n,s,a;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(a=(s=i.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};export{i as Default,Yt as __namedExportsOrder,Ut as default};
