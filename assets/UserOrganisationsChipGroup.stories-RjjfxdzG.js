import{aa as f,Q as h,af as C,ag as p,ai as F,m as I,am as s,ak as S,F as _,au as U,b as k}from"./iframe-m08o5kpZ.js";import{_ as c}from"./FSRow-B-YPupWd.js";import{F as d}from"./FSLoader-BV6nlvdH.js";import{F as O}from"./FSChipGroup-Bf-BWTer.js";import{C as y}from"./useColors-VFE5FEy3.js";import{u as G}from"./useUserOrganisations-dVyMnRYW.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BGmNJHgH.js";import"./useBreakpoints-DJoKUrd3.js";import"./color-0cJ2hAOZ.js";import"./elevation-17sRFhIL.js";import"./FSSlideGroup-DhViSbW5.js";import"./FSButtonNextIcon-DJWcjHEc.js";import"./FSButton-h8Qpb26F.js";import"./FSRouterLink-B5YKTMa9.js";import"./FSText-CgOKhj6k.js";import"./useSlots-BVLtknpd.js";import"./FSSpan-DvAfbAg3.js";import"./FSIcon--LO4mLZP.js";import"./VIcon-D6xuc32a.js";import"./size-BGGIitHm.js";import"./FSCard-DX_IczFk.js";import"./VProgressCircular-Dez56JIs.js";import"./intersectionObserver-DKEwcNCo.js";import"./FSCol-DAjYLgeg.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BexqpcJi.js";import"./index-CUJJFIT2.js";import"./group-B6tj1D2u.js";import"./VSlideGroupItem-w1DMTbXe.js";import"./FSWrapGroup-CvBK7AfS.js";import"./FSChip-CNaj_ph8.js";import"./FSMenu-2-Mjh7Fd.js";import"./VMenu-D-sXyAKW.js";import"./VOverlay-BUTXUBx9.js";import"./easing-DY7PVvcf.js";import"./anchor-DFSB0mSO.js";import"./lazy-ESDJ5Hjw.js";import"./router-Cmqb5Smr.js";import"./scopeId-DWEHBu2S.js";import"./transition-CFNV2pCy.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-De5zUlqo.js";import"./VDefaultsProvider-BZNYYdTM.js";import"./composableFactory-Cbe67x2X.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-brxmq45a.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
