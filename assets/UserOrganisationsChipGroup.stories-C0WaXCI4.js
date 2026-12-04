import{af as f,Q as F,ag as C,ah as p,aj as S,m as I,an as m,ao as s,al as _,F as G,ay as y,b as U}from"./iframe-BA4YvDXV.js";import{F as d}from"./FSRow-CXpG3h5N.js";import{F as k}from"./FSLoader-CXsyNz-A.js";import{F as L}from"./FSChipGroup-cC9kaOYd.js";import{C as $}from"./useColors-Qw2_e5NM.js";import{u as E}from"./useUserOrganisations-C7eZ-Sy9.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Dv8y04Ht.js";import"./useBreakpoints-uE1swXB9.js";import"./color-CtvvVvxy.js";import"./elevation-BazApoNK.js";import"./FSSlideGroup-BGutp82Q.js";import"./FSButtonNextIcon-CtcP4ALE.js";import"./FSButton-Dr79wryi.js";import"./FSRouterLink-CSHEO-RV.js";import"./FSText-vlW3Hdvx.js";import"./useSlots-DGj2SLml.js";import"./FSSpan-C8ID-C0D.js";import"./FSIcon-BAj-WuY7.js";import"./VIcon-DI4mIUoj.js";import"./size-ChtvE9TN.js";import"./FSCard-6ZmDQv0w.js";import"./VProgressCircular-BHSwQN8w.js";import"./intersectionObserver-DXqyntog.js";import"./FSCol-BkhUY45U.js";import"./VSlideGroup-B0fOBuHd.js";import"./index-TAvX5UWw.js";import"./group-BmeYL8ST.js";import"./VSlideGroupItem-Db8xreso.js";import"./FSWrapGroup-B9P7ZWms.js";import"./FSChip-BZUNPY4e.js";import"./FSMenu-DKiqLMJT.js";import"./VMenu-aX5G9uH9.js";import"./VOverlay-C7yA1o7r.js";import"./easing-DY7PVvcf.js";import"./anchor-CMOPXtNZ.js";import"./lazy-CAKVSqNo.js";import"./router-LPP0-oQ6.js";import"./scopeId-Dc9qcj6a.js";import"./transition-9__N8JpF.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-0CrSdrYN.js";import"./VDefaultsProvider-BnwK4LrK.js";import"./composableFactory-cLXb6STv.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-3kTyIQyU.js";const w=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:L,FSLoader:k,FSRow:d},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=E();return F(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:$,fetching:n}}});function B(r,i,n,a,v,x){var e;const l=m("FSLoader"),h=m("FSChipGroup");return r.fetching?(s(),p(d,{key:0},{default:S(()=>[(s(),_(G,null,y(4,t=>U(l,{key:t,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(h,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(t=>t.name)},r.$attrs),null,16,["color","items"]))}const O=C(w,[["render",B]]),$r={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:O,tags:["autodocs"]},o={render:r=>({components:{FSUserOrganisationsChipGroup:O},setup(){return{args:r}},template:`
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
