import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-BjKqRKjf.js";import{_ as c}from"./FSRow-db5Savue.js";import{F as d}from"./FSLoader-DTUki_Gf.js";import{F as O}from"./FSChipGroup-qy9yWq5b.js";import{C as y}from"./useColors-8Q79w0Aq.js";import{u as G}from"./useUserOrganisations-8JvgK9Gq.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CxSVYPaV.js";import"./useBreakpoints-DAjHR5jx.js";import"./color-DQV-D7Li.js";import"./elevation-hXkfG4lr.js";import"./FSSlideGroup-CYz0MAee.js";import"./FSButtonNextIcon-CT3FvmZ0.js";import"./FSButton-C7hepGYw.js";import"./FSRouterLink-DR1lI0mp.js";import"./FSText-59EQn7HA.js";import"./useSlots-_VsQYTYt.js";import"./FSSpan-CptWd6s3.js";import"./FSIcon-DiTzNv1a.js";import"./VIcon-BFBF-o8D.js";import"./size-Dz1OuoDj.js";import"./FSCard-QsgI82m7.js";import"./VProgressCircular-BM9FaBBs.js";import"./intersectionObserver-CnXGshdi.js";import"./FSCol-CCdNWctZ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-gFlpt_9Z.js";import"./index-DLxzKD-b.js";import"./group-B6tWHnpc.js";import"./VSlideGroupItem-CzNvuByq.js";import"./FSWrapGroup-ygtgCwxo.js";import"./FSChip-BXXrSkAO.js";import"./FSMenu-yUBNDhVp.js";import"./VMenu-DdrBH4Pw.js";import"./VOverlay-hGfTeV9J.js";import"./easing-DY7PVvcf.js";import"./anchor-yCZ_Od4W.js";import"./lazy-nedrOgTl.js";import"./router-r_MgOrPY.js";import"./scopeId-Dw-daf99.js";import"./transition-DYJ_HvHG.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C2nmxwe8.js";import"./VDefaultsProvider-p-48zu_S.js";import"./composableFactory-Ej_dOVWv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-B33pfLFc.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
