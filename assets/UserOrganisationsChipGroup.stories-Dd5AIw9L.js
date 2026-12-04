import{aa as h,Q as f,ag as C,ah as p,aj as F,m as I,an as o,al as S,F as U,av as y,b as G}from"./iframe-B-aTjdgU.js";import{F as c}from"./FSRow-CA_gLnG8.js";import{F as d}from"./FSLoader-DZ-LUQqf.js";import{F as O}from"./FSChipGroup-Dh-HWk-R.js";import{C as _}from"./useColors-CjhsT2PJ.js";import{u as k}from"./useUserOrganisations-C_k0ontb.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B_AZAk4r.js";import"./useBreakpoints-BUlwDCMl.js";import"./color-CmU1hPGL.js";import"./elevation-CvGBrAyr.js";import"./FSSlideGroup-B6XnrSPm.js";import"./FSButtonNextIcon-DwBXZQ2f.js";import"./FSButton-CnMC0QuD.js";import"./FSRouterLink-qMGg9vPi.js";import"./FSText-C9yQxUsL.js";import"./useSlots-BVnWFlln.js";import"./FSSpan-C0hD_rtU.js";import"./FSIcon-kYxhQpBa.js";import"./VIcon-pB5lRje4.js";import"./size-DBAVtyfh.js";import"./FSCard-BZg6SCzt.js";import"./VProgressCircular-BVXw5LOz.js";import"./intersectionObserver-DeAXVn_K.js";import"./FSCol-CbFaK-Y1.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D1WRucuF.js";import"./index-DFnmWODV.js";import"./group-DXpaBL_F.js";import"./VSlideGroupItem-dV8Bq6GF.js";import"./FSWrapGroup-D8Gba--1.js";import"./FSChip-iwM-4Nnr.js";import"./FSMenu-B862qL2H.js";import"./VMenu-Dvtg1ILC.js";import"./VOverlay-m43Qd8Ie.js";import"./easing-DY7PVvcf.js";import"./anchor-CUFzslut.js";import"./lazy-Ba4sW-ox.js";import"./router-4VCx4_Ap.js";import"./scopeId-yDI1GnDA.js";import"./transition-6b1RHmDX.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CgoHC2GQ.js";import"./VDefaultsProvider-D5yqZOZX.js";import"./composableFactory-Cvrq7u9E.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-xj8-rbMS.js";const $=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=k();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:_,fetching:a}}});function E(r,i,a,n,L,w){var e;return r.fetching?(o(),p(c,{key:0},{default:F(()=>[(o(),S(U,null,y(4,s=>G(d,{key:s,variant:"chip",height:"12px"})),64))]),_:1})):(o(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(s=>s.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",E]]),kr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{$r as __namedExportsOrder,kr as default,t as userOrganisations};
