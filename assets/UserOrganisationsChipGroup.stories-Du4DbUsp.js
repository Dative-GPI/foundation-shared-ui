import{aa as f,Q as h,af as C,ag as p,ai as F,m as I,am as s,ak as S,F as _,au as U,b as k}from"./iframe-D66aMssq.js";import{_ as c}from"./FSRow-lMkV5MGu.js";import{F as d}from"./FSLoader-Di3FCchD.js";import{F as O}from"./FSChipGroup-8vn808EJ.js";import{C as y}from"./useColors-CBh8UXXb.js";import{u as G}from"./useUserOrganisations-DoTLHpUt.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CSYD2b8o.js";import"./useBreakpoints-DA4C5BU1.js";import"./color-BGBH_ofn.js";import"./elevation-CVupcpGk.js";import"./FSSlideGroup-D8iXgnty.js";import"./FSButtonNextIcon-T5oJhxWT.js";import"./FSButton-BqXFFlkY.js";import"./FSRouterLink-CHcsiFxb.js";import"./FSText-DuJMK2v2.js";import"./useSlots-DYTPHP8z.js";import"./FSSpan-5ne5ewzW.js";import"./FSIcon-BOKikhNu.js";import"./VIcon-cu7EpKkS.js";import"./size-CHb9InAl.js";import"./FSCard-BSSNnuQR.js";import"./VProgressCircular-BtIpFCUL.js";import"./intersectionObserver-DmWHhma8.js";import"./FSCol-ZQsvlvlu.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-ndNF53wm.js";import"./index-BWRjBuYh.js";import"./group-D2vfIZci.js";import"./VSlideGroupItem-BRPaS6gS.js";import"./FSWrapGroup-OvIYOfsF.js";import"./FSChip-DH2ItM01.js";import"./FSMenu-CLyLllO6.js";import"./VMenu-C3rRjNHs.js";import"./VOverlay-Bw8unFmu.js";import"./easing-DY7PVvcf.js";import"./anchor-3Q5UAXgw.js";import"./lazy-2IhTRjKR.js";import"./router-DJaftVBW.js";import"./scopeId-a60ZMqCU.js";import"./transition-lGG7H3s-.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-U439HbJa.js";import"./VDefaultsProvider-D0ZmUwM9.js";import"./composableFactory-nP2UYz4D.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C4XLBcWF.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
