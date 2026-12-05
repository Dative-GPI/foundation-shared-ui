import{aa as f,Q as h,af as C,ag as p,ai as F,m as I,am as s,ak as S,F as _,au as U,b as k}from"./iframe-DCShB-YT.js";import{_ as c}from"./FSRow-BRUz8C5e.js";import{F as d}from"./FSLoader-DqBrYnTa.js";import{F as O}from"./FSChipGroup-BD90FPX1.js";import{C as y}from"./useColors-DV2JO-RJ.js";import{u as G}from"./useUserOrganisations-HgXJ35q2.js";import"./preload-helper-Dp1pzeXC.js";import"./css-B95V08Qz.js";import"./useBreakpoints-SI6kURv0.js";import"./color-D-eh9wYE.js";import"./elevation-cW7DwKlx.js";import"./FSSlideGroup-CCCJcvGX.js";import"./FSButtonNextIcon-aqL0Zoso.js";import"./FSButton-CXvVxdTp.js";import"./FSRouterLink-BwOfIvKL.js";import"./FSText-BhZEvkyh.js";import"./useSlots-BCTY6I8h.js";import"./FSSpan-BmIWtC-4.js";import"./FSIcon-BMPa4YUc.js";import"./VIcon-DENSUaUO.js";import"./size-BeVhU3ol.js";import"./FSCard-BX1Lphlb.js";import"./VProgressCircular-Cge7DoVz.js";import"./intersectionObserver-BEsCRQVN.js";import"./FSCol-CW9w_jFJ.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BowKuZQZ.js";import"./index-BWWq-r2K.js";import"./group-D7Bet1N3.js";import"./VSlideGroupItem-DFcWIViM.js";import"./FSWrapGroup-Bia2GT6y.js";import"./FSChip-iYhhD5MK.js";import"./FSMenu-CIfk7Vey.js";import"./VMenu-BOQh3k5G.js";import"./VOverlay-G62JdHKg.js";import"./easing-DY7PVvcf.js";import"./anchor-B8Qnrq2Q.js";import"./lazy-CVTjXEbE.js";import"./router-zEdBB9lq.js";import"./scopeId-8_ulc5q_.js";import"./transition-zT-vWVdu.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-Db6f4Ci_.js";import"./VDefaultsProvider-CJEuOC_M.js";import"./composableFactory-Xnzj5c_Y.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-CE7vTLiH.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{$r as __namedExportsOrder,Gr as default,t as userOrganisations};
