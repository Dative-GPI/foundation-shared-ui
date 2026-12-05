import{ac as h,Q as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-BWkz3moe.js";import{_ as c}from"./FSRow-BVT90Aq6.js";import{F as d}from"./FSLoader-Cj_cPNHi.js";import{F as O}from"./FSChipGroup-RAywjh6X.js";import{C as y}from"./useColors-BZLP6eyM.js";import{u as G}from"./useUserOrganisations-Cn3H0WD5.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DthV2IIm.js";import"./useBreakpoints-B_E0ZNeP.js";import"./color-DNw7zZea.js";import"./elevation-BXbr4dMt.js";import"./FSSlideGroup-CYmEhgtF.js";import"./FSButtonNextIcon-BkGGa_q5.js";import"./FSButton-BWu-75nM.js";import"./FSRouterLink-BKlGeId2.js";import"./FSText-C8cGhKZA.js";import"./useSlots-fY0k5LI2.js";import"./FSSpan-DNuaPEmR.js";import"./FSIcon-DylxsUMw.js";import"./VIcon-ni9uYMG4.js";import"./size-MudPYcKk.js";import"./FSCard-x9TF_mlB.js";import"./VProgressCircular-7Xm89zxN.js";import"./intersectionObserver-C_gYZRgl.js";import"./FSCol-DNgwMTem.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CdRwRqKp.js";import"./index-CxnwP1z-.js";import"./group-D8bX04xK.js";import"./VSlideGroupItem-jxIzabHs.js";import"./FSWrapGroup-CY9gkC0Z.js";import"./FSChip-TW_tmcP7.js";import"./FSMenu-CjFA7NeI.js";import"./VMenu-BrOJIzrE.js";import"./VOverlay-DBawod3d.js";import"./easing-DY7PVvcf.js";import"./anchor-BGOO4Sn4.js";import"./lazy-CqqP5H-f.js";import"./router-0W64Gj1q.js";import"./scopeId-CJKzNKrK.js";import"./transition-Du38m7OC.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-S0c_ghjs.js";import"./VDefaultsProvider-DQoZsRbw.js";import"./composableFactory-TiGgp6mQ.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-vxZwiQVZ.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
