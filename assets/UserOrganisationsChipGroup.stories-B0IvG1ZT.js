import{ad as f,Q as F,ae as C,af as p,ah as S,m as I,al as m,am as s,aj as _,F as G,aw as U,b as y}from"./iframe-Bns9NQvz.js";import{F as d}from"./FSRow-BXtkxrak.js";import{F as k}from"./FSLoader-BpePMl0Q.js";import{F as L}from"./FSChipGroup-UpEsqNO6.js";import{C as $}from"./useColors-DMslDC7c.js";import{u as w}from"./useUserOrganisations-JbNUWDKI.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./color-CsOgBmzK.js";import"./elevation--aePn05g.js";import"./FSSlideGroup-56Hk-Ipe.js";import"./FSButtonNextIcon-uaq-YbQ5.js";import"./FSButton-Cxf3xCJ4.js";import"./FSRouterLink--Gzry7sP.js";import"./FSText-BTB6CV5U.js";import"./useSlots-CBaAnHrY.js";import"./FSSpan-BnfpebKd.js";import"./FSIcon-BvPbSLLd.js";import"./VIcon-Ctw1uxON.js";import"./size-BQfbS-ay.js";import"./FSCard-56BXbROH.js";import"./VProgressCircular-qEQFvE5y.js";import"./intersectionObserver-BY0nEVbd.js";import"./FSCol-BisTvxip.js";import"./VSlideGroup-DbLMVU2T.js";import"./index-7Dv9tkVR.js";import"./group-BB8kWo1e.js";import"./VSlideGroupItem-Dyy2fxwu.js";import"./FSWrapGroup-DBa4qSd2.js";import"./FSChip-BMRSMPT4.js";import"./FSMenu-Bew_QLX1.js";import"./VMenu-CNL8KkVA.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./composableFactory-rf5m9pV5.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-CpwnInk9.js";const E=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:L,FSLoader:k,FSRow:d},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:e}=w();return F(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:e,ColorEnum:$,fetching:n}}});function B(r,i,n,e,v,x){var a;const l=m("FSLoader"),h=m("FSChipGroup");return r.fetching?(s(),p(d,{key:0},{default:S(()=>[(s(),_(G,null,U(4,t=>y(l,{key:t,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(h,I({key:1,color:r.ColorEnum.Light,items:(a=r.userOrganisations)==null?void 0:a.map(t=>t.name)},r.$attrs),null,16,["color","items"]))}const O=C(E,[["render",B]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:O,tags:["autodocs"]},o={render:r=>({components:{FSUserOrganisationsChipGroup:O},setup(){return{args:r}},template:`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    `}),args:{userOrganisationIds:["1","2"]}},wr=["userOrganisations"];var u,g,c;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(c=(g=o.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};export{wr as __namedExportsOrder,$r as default,o as userOrganisations};
