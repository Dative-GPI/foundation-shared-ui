import{a as d,b}from"./properties-BMq2UD_t.js";import{F as r}from"./FSSubgroupingsChipGroup-Q9ScSzf3.js";import{F as g}from"./FSChipGroup-CUj1u8y1.js";import{S as o}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-CHdT1Dsh.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-CMGVksPC.js";import"./FSIcon-CVpC2YIh.js";import"./useBreakpoints-DPNULOQ8.js";import"./useColors-DcO9tLdB.js";import"./css-D4F6Be9X.js";import"./VIcon-B6j4Vz2Z.js";import"./color-DRFkTEW5.js";import"./size-BDsGud4c.js";import"./FSSpan-DOgtGiXg.js";import"./useSlots-C9B7MCtF.js";import"./useTextFonts-CWMYelCo.js";import"./FSChip-BVtzOxep.js";import"./FSRow-C4Mzg3R8.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./FSButton-DE2717xg.js";import"./FSText-jkujOz3O.js";import"./FSCol-TykoByYv.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-DnKj0cO9.js";import"./index-CBbud8R4.js";import"./group-BLl2H1a5.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSMenu-B840i9KW.js";import"./vuetify-CTP8_15k.js";import"./VMenu-BjTgnYuc.js";import"./VOverlay-vdqufRfq.js";import"./easing-DY7PVvcf.js";import"./anchor-B4n-pRPM.js";import"./lazy-DjLRdmY-.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./transition-DigiY9AW.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CIn-DG6_.js";import"./VDefaultsProvider-Ddjv852W.js";const sr={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:r,tags:["autodocs"],argTypes:{...b([g],r),...d(r)}},c=[new o({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new o({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new o({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new o({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:n=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:c}},p={render:n=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:n}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:[c[0]]}},ur=["Multiple","Single"];var t,e,s;i.parameters={...i.parameters,docs:{...(t=i.parameters)==null?void 0:t.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: \`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    \`,
    }),
    args: {
        subgroupings: SUBGROUPINGS,
    },
}`,...(s=(e=i.parameters)==null?void 0:e.docs)==null?void 0:s.source}}};var u,m,a;p.parameters={...p.parameters,docs:{...(u=p.parameters)==null?void 0:u.docs,source:{originalSource:`{
    render: (args) => ({
        components: { FSSubgroupingsChipGroup },
        setup() {
            return { args };
        },
        template: \`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    \`,
    }),
    args: {
        subgroupings: [SUBGROUPINGS[0]],
    },
}`,...(a=(m=p.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};export{i as Multiple,p as Single,ur as __namedExportsOrder,sr as default};
