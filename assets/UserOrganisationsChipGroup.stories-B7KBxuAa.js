import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-CKilQI4c.js";import{_ as c}from"./FSRow-DCBHNBHG.js";import{F as d}from"./FSLoader-CmsDb6Yu.js";import{F as O}from"./FSChipGroup-COpl5EjN.js";import{C as y}from"./useColors-CFEi0U2U.js";import{u as G}from"./useUserOrganisations-DUReA05w.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CACgQNej.js";import"./useBreakpoints-DTbx8TBI.js";import"./color-BRfzNRlU.js";import"./elevation-C_WM1T65.js";import"./FSSlideGroup-DOfxBeV6.js";import"./FSButtonNextIcon-DZkh7K7l.js";import"./FSButton-AWeELm6Z.js";import"./FSRouterLink-Cdem03Sr.js";import"./FSText-CIoynTuL.js";import"./useSlots-D1QMvMfv.js";import"./FSSpan-Cua4FIjD.js";import"./FSIcon-BRKRp60x.js";import"./VIcon-D87a05-2.js";import"./size-DO0hS7yA.js";import"./FSCard-CRAiuq5y.js";import"./VProgressCircular-KSA_5I51.js";import"./intersectionObserver-BEEqzo2X.js";import"./FSCol-CZSh5uzs.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DBM_t-_x.js";import"./index-BRZHt_Jf.js";import"./group-h-2EUSXq.js";import"./VSlideGroupItem-BqeVRitb.js";import"./FSWrapGroup-0BU4zIcq.js";import"./FSChip-Dsx99B5R.js";import"./FSMenu-AaAscf0w.js";import"./vuetify-CTP8_15k.js";import"./VMenu-CYj1x3sQ.js";import"./VOverlay-BaF7pTPb.js";import"./easing-DY7PVvcf.js";import"./anchor-iU8-btvJ.js";import"./lazy-PnGfbgRm.js";import"./router-BfYA4_7P.js";import"./scopeId-CTwmbqMg.js";import"./transition-BdvIprwd.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C5CBb9rL.js";import"./VDefaultsProvider-DUKDRVoO.js";import"./composableFactory-DcW84YF-.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DGf_d_0B.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),wr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    `}),args:{userOrganisationIds:["1","2"]}},$r=["userOrganisations"];var m,u,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSUserOrganisationsChipGroup },
        setup() {
            return { args };
        },
        template: \`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    \`,
    }),
    args: {
        userOrganisationIds: ["1", "2"],
    },
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{$r as __namedExportsOrder,wr as default,t as userOrganisations};
