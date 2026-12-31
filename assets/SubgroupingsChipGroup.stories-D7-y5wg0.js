import{a as d,b}from"./properties-BMq2UD_t.js";import{F as r}from"./FSSubgroupingsChipGroup-D5tGFBqQ.js";import{F as g}from"./FSChipGroup-D43I1YZa.js";import{S as o}from"./subgroupingInfos-CBtJpNmo.js";import"./iframe-CBSP965r.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSubgroupingChip-Dn9akWau.js";import"./FSIcon-BX4CHYfq.js";import"./useBreakpoints-5qf3p28L.js";import"./useColors-B9Ga33B2.js";import"./css-CZjRhrIJ.js";import"./VIcon-DdkXg_v-.js";import"./color-D1yWOD9O.js";import"./size-BueL-okc.js";import"./FSSpan-YX63x6Ec.js";import"./useSlots-CoufHin3.js";import"./useTextFonts-C3Na6Fk5.js";import"./FSChip-XRjlLoB2.js";import"./FSRow-BKKDkAVt.js";import"./FSCard-Du7tz7Zp.js";import"./FSRouterLink-BSvu3ADS.js";import"./VProgressCircular-PvWtt3gy.js";import"./intersectionObserver-C9Rszfpe.js";import"./FSSlideGroup-CfR2b6Zk.js";import"./FSButtonNextIcon-oIxmMABG.js";import"./FSButton-CYG9BlzJ.js";import"./FSText-al-eTlJz.js";import"./FSCol-C6hAAl5_.js";import"./attrs-MHE5gvkP.js";import"./VSlideGroup-BHwcKWNJ.js";import"./index-DMtYqd5e.js";import"./group-CgvxjNTS.js";import"./VSlideGroupItem-BLzbx9_T.js";import"./FSWrapGroup-DAG8KBSw.js";import"./FSMenu-DHanUbd1.js";import"./VMenu-bmi8pWVg.js";import"./VOverlay-HjrGNQ60.js";import"./easing-DY7PVvcf.js";import"./anchor-CcvQLfZ_.js";import"./lazy-BJeLx-0v.js";import"./router-Bz2Ev0be.js";import"./scopeId-DtteNiQB.js";import"./transition-DHheypKH.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-zJH15o0d.js";import"./VDefaultsProvider-BJhUJ9cQ.js";const sr={title:"Core/Components/Lists/SubgroupingsChipGroup",subcomponents:{FSChipGroup:g},component:r,tags:["autodocs"],argTypes:{...b([g],r),...d(r)}},c=[new o({id:"subgrouping1",label:"Bâtiment",code:"batiment",groupingColor:"#FF9800",groupingIcon:"mdi-flash",groupingId:"grouping1",groupingLabel:"Usage énergétique",icon:"mdi-office-building"}),new o({id:"subgrouping2",label:"Usage énergétique",code:"usage-energetique",groupingColor:"#FF9800",groupingIcon:"mdi-office-building",groupingId:"grouping1",groupingLabel:"Bâtiment",icon:"mdi-flash"}),new o({id:"subgrouping3",label:"Remontées mécaniques",code:"remontees-mecaniques",groupingColor:"#4CAF50",groupingIcon:"mdi-snowflake",groupingId:"grouping2",groupingLabel:"Station de ski",icon:"mdi-gondola"}),new o({id:"subgrouping4",label:"Parking",code:"parking",groupingColor:"#2196F3",groupingIcon:"mdi-car",groupingId:"grouping3",groupingLabel:"Transport",icon:"mdi-parking"})],i={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:c}},n={render:p=>({components:{FSSubgroupingsChipGroup:r},setup(){return{args:p}},template:`
            <FSSubgroupingsChipGroup
                :subgroupings="args.subgroupings"
            />
    `}),args:{subgroupings:[c[0]]}},tr=["Multiple","Single"];var e,s,t;i.parameters={...i.parameters,docs:{...(e=i.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(t=(s=i.parameters)==null?void 0:s.docs)==null?void 0:t.source}}};var u,m,a;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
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
}`,...(a=(m=n.parameters)==null?void 0:m.docs)==null?void 0:a.source}}};export{i as Multiple,n as Single,tr as __namedExportsOrder,sr as default};
