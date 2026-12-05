import{ag as h,Q as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-CTGJ999y.js";import{_ as c}from"./FSRow-CLxBRoty.js";import{F as d}from"./FSLoader-ByKUGuPb.js";import{F as O}from"./FSChipGroup-BSIJje5q.js";import{C as y}from"./useColors-DMbWQhWE.js";import{u as G}from"./useUserOrganisations-Brz5yzJe.js";import"./preload-helper-Dp1pzeXC.js";import"./css-IlWIxs4w.js";import"./useBreakpoints-D8HUYyiC.js";import"./color-CrtKpKh_.js";import"./elevation-CHOzWQ59.js";import"./FSSlideGroup-GnR-cfFw.js";import"./FSButtonNextIcon-CKnNIaea.js";import"./FSButton-D-Lpw9Qj.js";import"./FSRouterLink-BCp2XJD5.js";import"./FSText-DyHD-Cuu.js";import"./useSlots-Ddz-sUtT.js";import"./FSSpan-DjgYHPTN.js";import"./FSIcon-DBs46x4g.js";import"./VIcon-sFfiDdBu.js";import"./size-EMVy5Yhj.js";import"./FSCard-hSklYW75.js";import"./VProgressCircular-CNqPFnao.js";import"./intersectionObserver-CRRJyIGA.js";import"./FSCol-CyzNIZtc.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-Co-hwGYY.js";import"./index-BI76OI2z.js";import"./group-Dw12Lgju.js";import"./VSlideGroupItem-CjDatIFR.js";import"./FSWrapGroup-D-tBdWYZ.js";import"./FSChip-CLzilrP2.js";import"./FSMenu-Dbc06Mzt.js";import"./VMenu-DNPCrgL-.js";import"./VOverlay-CfVoqppg.js";import"./easing-DY7PVvcf.js";import"./anchor-DfzNPNkh.js";import"./lazy-DBWlOFNv.js";import"./router-DeCoamTe.js";import"./scopeId-DpCZgRWV.js";import"./transition-tS_9Udhu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DKwObtlr.js";import"./VDefaultsProvider-B0zUP4vD.js";import"./composableFactory-BKJ4MQ5N.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-zvXfQ6fG.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
