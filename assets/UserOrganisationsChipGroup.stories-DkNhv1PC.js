import{aa as f,Q as F,ag as C,ah as p,aj as S,m as I,an as m,ao as s,al as _,F as G,ay as y,b as U}from"./iframe-DlyuLlRf.js";import{F as d}from"./FSRow-Bf0_rEGm.js";import{F as k}from"./FSLoader-C-W6Bz2o.js";import{F as L}from"./FSChipGroup-B4ULPFNh.js";import{C as $}from"./useColors-DM2uc4hv.js";import{u as E}from"./useUserOrganisations-CbvG0RIl.js";import"./preload-helper-Dp1pzeXC.js";import"./css-b9clbzqz.js";import"./useBreakpoints-Bo7Vz9Lm.js";import"./color-Cc7hPuSA.js";import"./elevation-JLz0Qlkt.js";import"./FSSlideGroup-BaZCbQ2G.js";import"./FSButtonNextIcon-BLtSzuAa.js";import"./FSButton-BWw-DcjC.js";import"./FSRouterLink-EjJeIo1b.js";import"./FSText-BA6K_Ux5.js";import"./useSlots-BcMWqHgk.js";import"./FSSpan-DCcJhXII.js";import"./FSIcon-CkifHRCh.js";import"./VIcon-8GWb4HvZ.js";import"./size-BRtepytB.js";import"./FSCard-d-UG1ugV.js";import"./VProgressCircular-CiEv4GLy.js";import"./intersectionObserver-CUWXNr_f.js";import"./FSCol-CyS6Xbs4.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DFlbS9hc.js";import"./index-USpEXbTj.js";import"./group-qwIezQ_B.js";import"./VSlideGroupItem-ZprH5EMo.js";import"./FSWrapGroup-DnXTQpu8.js";import"./FSChip-BXWBBx-f.js";import"./FSMenu-CBRFKOXN.js";import"./VMenu-BUYag6TQ.js";import"./VOverlay-mbKp0k7I.js";import"./easing-DY7PVvcf.js";import"./anchor-CrqI_jVN.js";import"./lazy-BpOh6EEu.js";import"./router-DjysLGqs.js";import"./scopeId-BMP1zl6p.js";import"./transition-DHy3m992.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-2REZvEKu.js";import"./VDefaultsProvider-BDL2LWlN.js";import"./composableFactory-BQZCttSA.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-C3ObeiEv.js";const w=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:L,FSLoader:k,FSRow:d},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=E();return F(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:$,fetching:n}}});function B(r,i,n,a,v,x){var e;const l=m("FSLoader"),h=m("FSChipGroup");return r.fetching?(s(),p(d,{key:0},{default:S(()=>[(s(),_(G,null,y(4,t=>U(l,{key:t,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(h,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(t=>t.name)},r.$attrs),null,16,["color","items"]))}const O=C(w,[["render",B]]),Er={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:O,tags:["autodocs"]},o={render:r=>({components:{FSUserOrganisationsChipGroup:O},setup(){return{args:r}},template:`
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
}`,...(c=(g=o.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};export{wr as __namedExportsOrder,Er as default,o as userOrganisations};
