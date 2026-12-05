import{aa as f,Q as h,af as C,ag as p,ai as F,m as I,am as s,ak as S,F as _,au as U,b as k}from"./iframe-DRYd8-rE.js";import{_ as c}from"./FSRow-C30c82we.js";import{F as d}from"./FSLoader-X4jPupJm.js";import{F as O}from"./FSChipGroup-bBDR1GC-.js";import{C as y}from"./useColors-DLwV41R9.js";import{u as G}from"./useUserOrganisations-O8EjKWCh.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DLqjJy08.js";import"./useBreakpoints-BMjyCyED.js";import"./color-CwN6KGm-.js";import"./elevation-qSDz8bRc.js";import"./FSSlideGroup-B-HH0sn2.js";import"./FSButtonNextIcon-BPi617PT.js";import"./FSButton-DI7BRigq.js";import"./FSRouterLink-uYsjdOmH.js";import"./FSText-2XczAiWf.js";import"./useSlots-C-JOfHb7.js";import"./FSSpan-Dih4vwh9.js";import"./FSIcon-CKa2dZht.js";import"./VIcon-FY4CLpxi.js";import"./size-CUGKKYUk.js";import"./FSCard-schC8JFg.js";import"./VProgressCircular-CzDIcpQs.js";import"./intersectionObserver-tlzbhX34.js";import"./FSCol-DyMOPWAa.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-udGy0Er5.js";import"./index-ClOxyLka.js";import"./group-ChuQJhr4.js";import"./VSlideGroupItem-B8YlDCtU.js";import"./FSWrapGroup-BlfIOkTh.js";import"./FSChip-BHkg_JYW.js";import"./FSMenu-D-7Awe-l.js";import"./VMenu-DX0_TvOK.js";import"./VOverlay-BO--9FM4.js";import"./easing-DY7PVvcf.js";import"./anchor-DcLjiaPz.js";import"./lazy-KHo24J4Z.js";import"./router-B2aUiXPD.js";import"./scopeId-DCjQ1-6a.js";import"./transition-BDc_bc7I.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C8yDg7OQ.js";import"./VDefaultsProvider-DcXUL0P7.js";import"./composableFactory-CVGfH07_.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-QPpNnuis.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:y,fetching:a}}});function w(r,i,a,n,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),Gr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
