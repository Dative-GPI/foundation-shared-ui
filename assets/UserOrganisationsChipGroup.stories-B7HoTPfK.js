import{ag as h,R as f,ah as C,ai as p,ak as F,m as I,ao as s,am as S,F as _,aw as U,b as k}from"./iframe-Bao-OUmR.js";import{_ as c}from"./FSRow-CuOoJEzT.js";import{F as d}from"./FSLoader-OcbnccS_.js";import{F as O}from"./FSChipGroup-e9ljVQpO.js";import{C as y}from"./useColors-Cp5QIfjM.js";import{u as G}from"./useUserOrganisations-B3i3UCHW.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DKar_vS8.js";import"./useBreakpoints-DDDHtjoh.js";import"./color-DI0vkQ8V.js";import"./elevation-Dkr9eXxt.js";import"./FSSlideGroup-DcWNaZkM.js";import"./FSButtonNextIcon-CUpRrQIt.js";import"./FSButton-3JpaznIr.js";import"./FSRouterLink-Dv5nvmjp.js";import"./FSText-CukNoJWl.js";import"./useSlots-CUugBx_z.js";import"./FSSpan-CTB0u2bP.js";import"./FSIcon-DqizC1PF.js";import"./VIcon-Cn-eaUuZ.js";import"./size-C7C4LaU-.js";import"./FSCard-EzdnbMrk.js";import"./VProgressCircular-Chfbgu5C.js";import"./intersectionObserver-DGaMNDBi.js";import"./FSCol-SbtrZ6o0.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-2i2Y0TrG.js";import"./index-DQ9etba8.js";import"./group-DkLTWEKd.js";import"./VSlideGroupItem-DshMSwMe.js";import"./FSWrapGroup-hHTYSIZN.js";import"./FSChip-BGoJ0BT_.js";import"./FSMenu-u9MvufaD.js";import"./VMenu-DVhGAwnD.js";import"./VOverlay-EP7_lMHl.js";import"./easing-DY7PVvcf.js";import"./anchor-BrmyqoI7.js";import"./lazy-Dk1T64JE.js";import"./router-CvR4Pr1D.js";import"./scopeId-Cretrb9o.js";import"./transition-Fuy7__FD.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-jYHnbbcQ.js";import"./VDefaultsProvider-DmdTxOs3.js";import"./composableFactory-BWXr1naz.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Bon0lED5.js";const w=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function $(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C(w,[["render",$]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
