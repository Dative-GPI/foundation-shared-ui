import{af as f,R as h,ak as C,al as p,an as F,m as I,ar as s,ap as S,F as _,az as U,b as k}from"./iframe-DroBzPkr.js";import{_ as c}from"./FSRow-BGc1z4Ma.js";import{F as d}from"./FSLoader-DTQnvU58.js";import{F as O}from"./FSChipGroup-C_vPNw5I.js";import{C as y}from"./useColors-C-alLrGn.js";import{u as G}from"./useUserOrganisations-RUlHrK_T.js";import"./preload-helper-Dp1pzeXC.js";import"./css-CJa-9T-X.js";import"./useBreakpoints-CJdN3H02.js";import"./color-Do4nOKER.js";import"./elevation-137tbTUW.js";import"./FSSlideGroup-Bl8dM1Kr.js";import"./FSButtonNextIcon-CZziZLcm.js";import"./FSButton-Dl3kH6aE.js";import"./FSRouterLink-BxnzvJHV.js";import"./FSText-vgHZ-RwU.js";import"./useSlots-DgjIzSMg.js";import"./FSSpan-Cw5dnHah.js";import"./FSIcon-BgZN47n8.js";import"./VIcon-D5wfO4vS.js";import"./size-CkgZIkpb.js";import"./FSCard-CQrRD5Y9.js";import"./VProgressCircular-BJkWZ1-h.js";import"./intersectionObserver-Db-64NSk.js";import"./FSCol-Dz7iMIFH.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-CLDo7b2Y.js";import"./index-DAqgCEPG.js";import"./group-BQOGo2Sd.js";import"./VSlideGroupItem-CC381JtD.js";import"./FSWrapGroup-BA8hN6qn.js";import"./FSChip-D1GyrS-B.js";import"./FSMenu-aWXTzou3.js";import"./vuetify-CTP8_15k.js";import"./VMenu-D7iBYDRT.js";import"./VOverlay-BZF6cYsY.js";import"./easing-DY7PVvcf.js";import"./anchor-DH_rRwF3.js";import"./lazy-D99iZadC.js";import"./router-RYvRcL8K.js";import"./scopeId-CaFK2p0s.js";import"./transition-D8RmgN6H.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-D--AuTLU.js";import"./VDefaultsProvider-DWL1EUTH.js";import"./composableFactory-DJsn40CW.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-DhF1c7fH.js";const $=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=G();return h(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:y,fetching:n}}});function w(r,i,n,a,E,L){var e;return r.fetching?(s(),p(c,{key:0},{default:F(()=>[(s(),S(_,null,U(4,o=>k(d,{key:o,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(o=>o.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",w]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
