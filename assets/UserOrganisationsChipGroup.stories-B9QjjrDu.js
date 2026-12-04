import{af as f,Q as F,ag as C,ah as p,aj as S,m as I,an as m,ao as s,al as _,F as G,ay as y,b as U}from"./iframe-C6XcUpek.js";import{F as d}from"./FSRow-DTqjarAx.js";import{F as k}from"./FSLoader-CDG58GE4.js";import{F as L}from"./FSChipGroup-DucGNUj3.js";import{C as $}from"./useColors-B7w7mNm3.js";import{u as E}from"./useUserOrganisations-CyQctLjC.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./color-tFOZ4N26.js";import"./elevation-DRkgCbs_.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSText-ByvVNocT.js";import"./useSlots-q4jxVzfx.js";import"./FSSpan-CZVQP_Q4.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./FSCol-D0cfG9wp.js";import"./VSlideGroup-CQDjKM_t.js";import"./index-CQnHMG20.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSChip-BX6XtAWb.js";import"./FSMenu-uubLqN6p.js";import"./VMenu-DkO-z7uz.js";import"./VOverlay-BRkUYhCX.js";import"./easing-DY7PVvcf.js";import"./anchor-DV1FndHI.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./transition-CmB_j7Dq.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C4wsq7PL.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./composableFactory-DntcoiIk.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-7AdV28L9.js";const w=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:L,FSLoader:k,FSRow:d},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=E();return F(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:$,fetching:n}}});function B(r,i,n,a,v,x){var e;const l=m("FSLoader"),h=m("FSChipGroup");return r.fetching?(s(),p(d,{key:0},{default:S(()=>[(s(),_(G,null,y(4,t=>U(l,{key:t,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(h,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(t=>t.name)},r.$attrs),null,16,["color","items"]))}const O=C(w,[["render",B]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:O,tags:["autodocs"]},o={render:r=>({components:{FSUserOrganisationsChipGroup:O},setup(){return{args:r}},template:`
      <FSUserOrganisationsChipGroup
        :userOrganisationIds="args.userOrganisationIds"
      />
    `}),args:{userOrganisationIds:["1","2"]}},Er=["userOrganisations"];var u,g,c;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(c=(g=o.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};export{Er as __namedExportsOrder,$r as default,o as userOrganisations};
