import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-Duwswhw1.js";import{_ as c}from"./FSRow-CyEp6LcL.js";import{F as d}from"./FSLoader-DqV7sbr1.js";import{F as O}from"./FSChipGroup-BqKDW6Y3.js";import{C as y}from"./useColors-DsH6avu4.js";import{u as G}from"./useUserOrganisations-Dx3zxBHb.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CLUuspLV.js";import"./useBreakpoints-BpDNi2Pm.js";import"./color-BQIPoXNI.js";import"./elevation-DG6H6SV0.js";import"./FSSlideGroup-UxsJGZ7L.js";import"./FSButtonNextIcon-DaeQYw0n.js";import"./FSButton-D0nSQksc.js";import"./FSRouterLink-BGcZDD54.js";import"./FSText-DXWjq02O.js";import"./useSlots-vaak-Ik_.js";import"./FSSpan-CqXvgxxs.js";import"./FSIcon-BQceSjse.js";import"./VIcon-9wuBKOGH.js";import"./size-Bhstv1GU.js";import"./FSCard-Q5nX02Yp.js";import"./VProgressCircular-Q6l0bLoG.js";import"./intersectionObserver-Cz50ouP1.js";import"./FSCol-BiSBu27b.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-SuY598zY.js";import"./index-Cg95I4zE.js";import"./group-BSMTx46e.js";import"./VSlideGroupItem-aHuWHHXY.js";import"./FSWrapGroup-CeDj17yL.js";import"./FSChip-DzyGKkcv.js";import"./FSMenu-CmaDsRk9.js";import"./VMenu-BAiEAXQJ.js";import"./VOverlay-Da1hgl5G.js";import"./easing-DY7PVvcf.js";import"./anchor-rHcz60c2.js";import"./lazy-C_TQXWYJ.js";import"./router-C0fN-AED.js";import"./scopeId-Ii0jzBE6.js";import"./transition-v4NxO7R3.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Dxerd7dw.js";import"./VDefaultsProvider-B4tgowIR.js";import"./composableFactory-BqeNWlJv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DedxH9DQ.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
