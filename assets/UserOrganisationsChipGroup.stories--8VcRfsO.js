import{aa as h,Q as f,ag as C,ah as p,aj as F,m as I,an as o,al as S,F as U,av as y,b as G}from"./iframe-Cj2ttLEu.js";import{F as c}from"./FSRow-BSlmTsCq.js";import{F as d}from"./FSLoader-B_kONFug.js";import{F as O}from"./FSChipGroup-C0hQ7sxc.js";import{C as _}from"./useColors-nOdo2XZ2.js";import{u as k}from"./useUserOrganisations-77lVrZSk.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./color-Bv9JFTUI.js";import"./elevation-DFd_OhsK.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./FSButton-rojmkbRL.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSText-CsyEJBoc.js";import"./useSlots-BCLRn2H4.js";import"./FSSpan-DOE4Ga_2.js";import"./FSIcon-BBsQHmYN.js";import"./VIcon-CWaX5SSm.js";import"./size-Bbp2depq.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./intersectionObserver-Dj6ccKpx.js";import"./FSCol-DHHZv121.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DJN6PIG2.js";import"./index-CrqLqI5l.js";import"./group-BBzqqZdw.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSChip-DF0gbTwE.js";import"./FSMenu-C3RA8a69.js";import"./VMenu-CVjtczrw.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./transition-CN7hegjx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./composableFactory-DT0jZi-t.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-Cw0qdHrJ.js";const $=h({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:O,FSLoader:d,FSRow:c},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:a,entities:n}=k();return f(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:n,ColorEnum:_,fetching:a}}});function E(r,i,a,n,L,w){var e;return r.fetching?(o(),p(c,{key:0},{default:F(()=>[(o(),S(U,null,y(4,s=>G(d,{key:s,variant:"chip",height:"12px"})),64))]),_:1})):(o(),p(O,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(s=>s.name)},r.$attrs),null,16,["color","items"]))}const l=C($,[["render",E]]),kr={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:l,tags:["autodocs"]},t={render:r=>({components:{FSUserOrganisationsChipGroup:l},setup(){return{args:r}},template:`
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
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{$r as __namedExportsOrder,kr as default,t as userOrganisations};
