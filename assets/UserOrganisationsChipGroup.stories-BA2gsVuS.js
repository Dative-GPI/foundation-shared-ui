import{aa as f,Q as h,af as C,ag as p,ai as F,m as I,am as s,ak as S,F as _,au as U,b as k}from"./iframe-BEjr9Jrn.js";import{_ as c}from"./FSRow-CidnvX9G.js";import{F as d}from"./FSLoader-DWQaxJ45.js";import{F as O}from"./FSChipGroup-B-52s6k-.js";import{C as y}from"./useColors-DF2cp--9.js";import{u as G}from"./useUserOrganisations-Ds6V3fHk.js";import"./preload-helper-Dp1pzeXC.js";import"./css-9XU4WNqn.js";import"./useBreakpoints-B1Speyhg.js";import"./color-DkzM4BZK.js";import"./elevation-EwNqkIlJ.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./FSButton-Et_c61wd.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSText-Dbmnhgod.js";import"./useSlots-CjlgMs9k.js";import"./FSSpan-bth_NFrE.js";import"./FSIcon-CsSYTmlT.js";import"./VIcon-C5DkFJ4b.js";import"./size-BgQefr7L.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./intersectionObserver-ChXYUXMg.js";import"./FSCol-MXFGcN6y.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CnRGMFk-.js";import"./index-DjJH9mRB.js";import"./group-byemQkqw.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSChip-BywMUstA.js";import"./FSMenu-De6i55_Z.js";import"./VMenu-DZTQPc5k.js";import"./VOverlay-Bt2V94JK.js";import"./easing-DY7PVvcf.js";import"./anchor-C-uNoFhf.js";import"./lazy-BJ59rguB.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./transition-D5tC_p1s.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DXSdA-11.js";import"./VDefaultsProvider-CrejH4xE.js";import"./composableFactory-C0v9t0oI.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-BSGOteAu.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
