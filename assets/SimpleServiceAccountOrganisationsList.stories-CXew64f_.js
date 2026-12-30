import{ag as u,K as l,al as g,am as d,m as S,as as O,s as f}from"./iframe-CkBeCRg1.js";import{_ as o}from"./FSSimpleList-OgeyKD6z.js";import{u as _}from"./useServiceAccountOrganisations-D199fXUd.js";import{a as v,b as A}from"./properties-BMq2UD_t.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-pvQOH7xM.js";import"./css-BsKJOKfv.js";import"./useBreakpoints-BTX2vj2k.js";import"./FSCol-DuxGvjN4.js";import"./FSLoader-KN3S_Lf-.js";import"./useColors-DXDGzb1e.js";import"./color-Ct6aOhJY.js";import"./elevation-CKTqC80q.js";import"./FSFadeOut-DCHLZkbs.js";import"./FSSlideGroup-ZEHB6RxZ.js";import"./FSButtonNextIcon-CD-qBhCR.js";import"./FSButton-DibsBrvU.js";import"./FSRouterLink-CsvEWju6.js";import"./FSText-CyKReT4f.js";import"./useSlots-BabiXxuS.js";import"./useTextFonts-JIGyrvfD.js";import"./FSSpan-DBfiF-xO.js";import"./FSIcon-rdcTBtW6.js";import"./VIcon-Ctu31ROp.js";import"./size-DKGPRplY.js";import"./FSCard-B4zJhfCb.js";import"./VProgressCircular-BU66BvjH.js";import"./intersectionObserver-CbgPjvW6.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CY3ob_ic.js";import"./index-CDns08Hh.js";import"./group-Butnmyzx.js";import"./VSlideGroupItem-XRvBNSfM.js";import"./FSSearchField-BD719pDb.js";import"./FSTextField-Bvg3PDbf.js";import"./FSBaseField-CP8PArWt.js";import"./useRules-C3IZK6GJ.js";import"./VInput-CStiaVpG.js";import"./transition-DIJeF4Y_.js";import"./density-CmXovJGs.js";import"./VTextField-BOgpQZ-8.js";import"./VField-DkbOvk14.js";import"./VLabel-fAt9ms3k.js";import"./loader-1QOPZvdT.js";import"./VProgressLinear-BjSd6vXX.js";import"./anchor-CeiV1w57.js";import"./rounded-5pa_Yr3u.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-D2oHsLKy.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Dc-Krd6_.js";import"./props-CkbQL5BV.js";import"./FSImage-aOXe8exT.js";import"./FSImageUI-Dblg55ql.js";import"./VImg-iqPmkQz6.js";import"./useImages-DC15DTlR.js";import"./composableFactory-Cf8i2qw1.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CaGxWAHu.js";import"./FSTile-DdDCeKXQ.js";import"./FSCheckbox-C3rMB51p.js";import"./VCheckboxBtn-C-uPAjlR.js";import"./VSelectionControl-kxhMmzbM.js";import"./index-CnZgQ0jw.js";import"./FSButtonEditIcon-Cuk245zt.js";import"./FSButtonRemoveIcon-Ctn9RHY8.js";import"./filter-Cb9QXRIV.js";import"./searchTools-BJkFNaqN.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C_IxgXkK.js";const L=u({name:"FSSimpleServiceAccountOrganisationsList",components:{FSSimpleList:o},props:{serviceAccountOrganisationFilters:{type:Object,required:!1,default:()=>({})}},setup(t){const{entities:e,getMany:m,fetching:p}=_();return l(()=>t.serviceAccountOrganisationFilters,()=>{m(t.serviceAccountOrganisationFilters)},{immediate:!0,deep:!0}),{serviceAccountOrganisations:e,fetching:p}}});function F(t,e,m,p,c,h){return O(),d(o,S({items:t.serviceAccountOrganisations,loading:t.fetching},t.$attrs),null,16,["items","loading"])}const r=g(L,[["render",F]]);f();const{action:C}=__STORYBOOK_MODULE_ACTIONS__,Nt={title:"Core/Components/Lists/Simple Lists/SimpleServiceAccountOrganisationsList",component:r,tags:["autodocs"],argTypes:{...A([o],r),...v(r)}},i={render:t=>({components:{FSSimpleServiceAccountOrganisationsList:r},setup(){return{args:t}},template:`
      <FSSimpleServiceAccountOrganisationsList
        v-bind="args"
      />
    `}),args:{tileProps:t=>({onClick:()=>C("clicked item")(t)})}},Rt=["Default"];var n,s,a;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
