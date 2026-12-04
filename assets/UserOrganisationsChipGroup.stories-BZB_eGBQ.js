import{aa as f,Q as F,ag as C,ah as p,aj as S,m as I,an as m,ao as s,al as _,F as G,ay as y,b as U}from"./iframe-BaLUPea1.js";import{F as d}from"./FSRow-DEtD5hfe.js";import{F as k}from"./FSLoader-BCE0Ug7E.js";import{F as L}from"./FSChipGroup-ocmaOMQ5.js";import{C as $}from"./useColors-DQuKylj3.js";import{u as E}from"./useUserOrganisations-C7vaL-Ij.js";import"./preload-helper-Dp1pzeXC.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./color-Dswuju6C.js";import"./elevation-C_ATaTfY.js";import"./FSSlideGroup-Hp1I-UdC.js";import"./FSButtonNextIcon-C76xqR1E.js";import"./FSButton-4CHE5SBg.js";import"./FSRouterLink-5eAAfS-F.js";import"./FSText-D9E-gXV9.js";import"./useSlots-PshumQhB.js";import"./FSSpan-BXGPCEyL.js";import"./FSIcon-DaXlGfLM.js";import"./VIcon-Cf7iXit6.js";import"./size-xPJcOEsw.js";import"./FSCard-DghSOp7A.js";import"./VProgressCircular-D_dJsYjM.js";import"./intersectionObserver-Ccqvfd_E.js";import"./FSCol-dFQJg_tX.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BvBP9dxP.js";import"./index-Bvdor4wQ.js";import"./group-DY1Hs-_W.js";import"./VSlideGroupItem-BP2USI_k.js";import"./FSWrapGroup-JYrtVcLu.js";import"./FSChip-BaYTMp9u.js";import"./FSMenu-DR4Wg9gt.js";import"./VMenu-sZm-xXtX.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./composableFactory-BGKFFg4n.js";import"./datesTools-DpylUQoJ.js";import"./startOfWeek-uXTpkxA4.js";import"./permissionInfos-BPDgTHQl.js";import"./base-D7_ACz97.js";const w=f({name:"FSUserOrganisationsChipGroup",components:{FSChipGroup:L,FSLoader:k,FSRow:d},props:{userOrganisationIds:{type:Array,required:!1}},setup(r){const{getMany:i,fetching:n,entities:a}=E();return F(()=>r.userOrganisationIds,async()=>{r.userOrganisationIds&&r.userOrganisationIds.length>0&&i({userOrganisationsIds:r.userOrganisationIds})},{immediate:!0}),{userOrganisations:a,ColorEnum:$,fetching:n}}});function B(r,i,n,a,v,x){var e;const l=m("FSLoader"),h=m("FSChipGroup");return r.fetching?(s(),p(d,{key:0},{default:S(()=>[(s(),_(G,null,y(4,t=>U(l,{key:t,variant:"chip",height:"12px"})),64))]),_:1})):(s(),p(h,I({key:1,color:r.ColorEnum.Light,items:(e=r.userOrganisations)==null?void 0:e.map(t=>t.name)},r.$attrs),null,16,["color","items"]))}const O=C(w,[["render",B]]),Er={title:"Core/Components/Lists/FSUserOrganisationsChipGroup",component:O,tags:["autodocs"]},o={render:r=>({components:{FSUserOrganisationsChipGroup:O},setup(){return{args:r}},template:`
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
