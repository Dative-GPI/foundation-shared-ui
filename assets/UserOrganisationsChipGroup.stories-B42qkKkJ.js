import{ag as f,K as h,al as C,am as p,ao as F,m as I,as as s,aq as S,F as _,aA as U,b as y}from"./iframe-B4pK-IKK.js";import{_ as c}from"./FSRow-DNH4slfy.js";import{F as d}from"./FSLoader-BLGLkYtk.js";import{F as O}from"./FSChipGroup-BULI-V8d.js";import{C as G}from"./useColors-mqfpXsmO.js";import{u as k}from"./useUserOrganisations-dt9CfU0w.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./color-CYSonI7u.js";import"./elevation-CNhtlUtL.js";import"./FSSlideGroup-ChLbMr1t.js";import"./FSButtonNextIcon-CFBbKqoA.js";import"./FSButton-CP8xiyWj.js";import"./FSRouterLink-MniU8QuP.js";import"./FSText-BKQzWpfn.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";import"./FSSpan-D__xtPXl.js";import"./FSIcon-fd8zgc1y.js";import"./VIcon-B_ynWHT8.js";import"./size-BlSHxfGZ.js";import"./FSCard-Drjh_a42.js";import"./VProgressCircular-Zho1nol-.js";import"./intersectionObserver-DzKo3Atn.js";import"./FSCol-BoTXoxNu.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-U0HgitXK.js";import"./index-nc_5LqLx.js";import"./group-CmkgsT9t.js";import"./VSlideGroupItem-DLI7SCac.js";import"./FSWrapGroup-DXjpPo5S.js";import"./FSChip-CHzkzFLa.js";import"./FSMenu-BBeRmMtO.js";import"./VMenu-DPx82jNy.js";import"./VOverlay-CF3ahyCI.js";import"./easing-DY7PVvcf.js";import"./anchor-B_aSHcVB.js";import"./lazy-BUdmyeZg.js";import"./router-BZensKhh.js";import"./scopeId-zPPhnEhB.js";import"./transition-ioqhlhLR.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CaZO3Sjo.js";import"./VDefaultsProvider-D_tJYghF.js";import"./composableFactory-D4rEFOey.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DHAdHjFF.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=k();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:G,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>y(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{wr as __namedExportsOrder,$r as default,t as userOrganisations};
