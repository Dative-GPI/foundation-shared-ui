import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-DbScePhi.js";import{_ as c}from"./FSRow-KxCttluq.js";import{F as d}from"./FSLoader-CwWJAzCZ.js";import{F as O}from"./FSChipGroup-Ca2gA7Zt.js";import{C as y}from"./useColors-DZetX1di.js";import{u as G}from"./useUserOrganisations-D-7-6zV-.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DFC7C-8P.js";import"./useBreakpoints-CRuIxWVI.js";import"./color-C3mQ4Jzq.js";import"./elevation-BrfciMWJ.js";import"./FSSlideGroup-C3N-weAx.js";import"./FSButtonNextIcon-CgYSwBxW.js";import"./FSButton-NYV3j1zR.js";import"./FSRouterLink-TpoWe-yy.js";import"./FSText-DzRySWY-.js";import"./useSlots-B0rU1NU8.js";import"./FSSpan-BessVZtE.js";import"./FSIcon-wxqPtTHy.js";import"./VIcon-De6Wyq1X.js";import"./size-Dkp-BpgF.js";import"./FSCard-BBWKVJLI.js";import"./VProgressCircular-CAc1zZbz.js";import"./intersectionObserver-ze4CBjuC.js";import"./FSCol-CKZq2EvR.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-D93dHD5J.js";import"./index-BdAzZl9u.js";import"./group-DKKhCp81.js";import"./VSlideGroupItem-DWoeHNgx.js";import"./FSWrapGroup-BiDnmmt1.js";import"./FSChip-BNOxsJri.js";import"./FSMenu-B9kr3fTe.js";import"./VMenu-WJAo7GY6.js";import"./VOverlay-DYBz3pC5.js";import"./easing-DY7PVvcf.js";import"./anchor-C1eEl0Tq.js";import"./lazy-bFrQcmNr.js";import"./router-BkDkTpUB.js";import"./scopeId-GFUAXvVa.js";import"./transition-DsZ9EWaT.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DpLZ7r1P.js";import"./VDefaultsProvider-DsF6priO.js";import"./composableFactory-P9GjfhWc.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Bhl0EBuN.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    `}),args:{userOrganisationIds:["1","2"]}},wr=["userOrganisations"];var m,u,g;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{wr as __namedExportsOrder,Gr as default,t as userOrganisations};
