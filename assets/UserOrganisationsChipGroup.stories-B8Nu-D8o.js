import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-BH4-ANPI.js";import{_ as c}from"./FSRow-CYsqV3ei.js";import{F as d}from"./FSLoader-DQw6XwiG.js";import{F as O}from"./FSChipGroup-DsGRCNx5.js";import{C as y}from"./useColors-b9iW5NUu.js";import{u as G}from"./useUserOrganisations-DiF8QKuD.js";import"./preload-helper-Dp1pzeXC.js";import"./css-veo0I_SR.js";import"./useBreakpoints-C_4cc6EY.js";import"./color-CVWm3h_d.js";import"./elevation-D74fCQWm.js";import"./FSSlideGroup-DVZUJeyr.js";import"./FSButtonNextIcon-DkBBy9zh.js";import"./FSButton-DJyeefwW.js";import"./FSRouterLink-E2Jh4vVX.js";import"./FSText-D6D59gb_.js";import"./useSlots-DXLDqfrS.js";import"./FSSpan-BL9yI-eD.js";import"./FSIcon-BychSWsL.js";import"./VIcon-0QF0XkUq.js";import"./size-BHwM4Oob.js";import"./FSCard-BXDuTvED.js";import"./VProgressCircular-C61OlY_a.js";import"./intersectionObserver-DaRZEz1_.js";import"./FSCol-DN5hATBE.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-zbbZ3Arp.js";import"./index-B-Qutnfi.js";import"./group-BP4wtDAl.js";import"./VSlideGroupItem-CxYvpGOv.js";import"./FSWrapGroup-BZ0pGfKS.js";import"./FSChip-D3WoAPdO.js";import"./FSMenu-DQyHlz15.js";import"./VMenu-C1-24HG7.js";import"./VOverlay-CzAD_2-G.js";import"./easing-DY7PVvcf.js";import"./anchor-kKhaUkDv.js";import"./lazy-Bvwr_vlf.js";import"./router-DMfhxDrR.js";import"./scopeId-Bet7CSwW.js";import"./transition-DVqul4Lb.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-7o-_ky7u.js";import"./VDefaultsProvider-DbarXfNY.js";import"./composableFactory-C-_zaoeK.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Una2ec1U.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
