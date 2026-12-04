import{p as I,aC as G,g as h,E as ne,a as C,b as t,w as oe,bb as Fe,I as N,c as S,d as ge,aB as te,$ as Pe,aD as be,D as ye,O as i,aA as Te,bq as Ae,aa as ae,ag as le,ah as v,aj as d,m as Ie,an as u,am as w,as as O,ao as _,ap as B,al as he,F as Ce,av as Ve,M as ke}from"./iframe-D8phHAxG.js";import{F as re}from"./FSRichTextField-DaXHDGgO.js";import{F as g}from"./FSIcon-CZJwt2jm.js";import{_ as ie}from"./FSSpan-5deBeXaD.js";import{F as V}from"./FSText-BQXKAHto.js";import{F as se}from"./FSCol-BbYZQNrG.js";import{F as $}from"./FSRow-DNEYkt72.js";import{u as Ee,C as H}from"./useColors-DVdtQ7FF.js";import{s as L}from"./css-6AmbDtvG.js";import{d as we}from"./index-DjGoTPr7.js";import{m as _e,u as Be}from"./lazy-RonyF57a.js";import{b as ce}from"./color-B7y0ijVh.js";import{R as $e}from"./index-Deb6ziTb.js";import{V as de}from"./VDefaultsProvider-kvFsUXJ9.js";import{V as qe}from"./VIcon-CVN2DWbN.js";import{u as De,m as Ge}from"./elevation-HIVNgnQq.js";import{u as Re,m as Ne,b as Oe,a as He}from"./group-8JIuoJiM.js";import{u as Le,m as ze}from"./rounded-ClCisKvx.js";import{u as je}from"./useSlots-BbVg3zx4.js";import{F as Ke}from"./FSButton-DWPN6ylZ.js";import{b as Me}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-CYJ-2Gpd.js";import"./FSSearchField-BpRDHPlC.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./useBreakpoints-8x5inhSQ.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./transition-zBH6gLA1.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./intersectionObserver-BzXSzSP9.js";import"./anchor-CvqH9JUs.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C-jEX435.js";import"./FSRouterLink-BSVYE6Pe.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./FSDialogMenu-AqlJfOA0.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./dialog-transition-C7HzX9Vd.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./filter-B9jCR8Cm.js";import"./FSMenu-CGkEZsSB.js";import"./FSTextArea-CtabUIHx.js";import"./FSMarkdown-BA5dd_ZK.js";const P=Symbol.for("vuetify:v-expansion-panel"),pe=I({...G(),..._e()},"VExpansionPanelText"),q=h()({name:"VExpansionPanelText",props:pe(),setup(e,l){let{slots:o}=l;const n=ne(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:r,onAfterLeave:p}=Be(e,n.isSelected);return C(()=>t(we,{onAfterLeave:p},{default:()=>{var a;return[oe(t("div",{class:["v-expansion-panel-text",e.class],style:e.style},[o.default&&r.value&&t("div",{class:"v-expansion-panel-text__wrapper"},[(a=o.default)==null?void 0:a.call(o)])]),[[Fe,n.isSelected.value]])]}})),{}}}),me=I({color:String,expandIcon:{type:N,default:"$expand"},collapseIcon:{type:N,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...G()},"VExpansionPanelTitle"),D=h()({name:"VExpansionPanelTitle",directives:{Ripple:$e},props:me(),setup(e,l){let{slots:o}=l;const n=ne(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:r,backgroundColorStyles:p}=ce(e,"color"),a=S(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),c=S(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return C(()=>{var f;return oe(t("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},r.value,e.class],style:[p.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[t("span",{class:"v-expansion-panel-title__overlay"},null),(f=o.default)==null?void 0:f.call(o,a.value),!e.hideActions&&t(de,{defaults:{VIcon:{icon:c.value}}},{default:()=>{var F;return[t("span",{class:"v-expansion-panel-title__icon"},[((F=o.actions)==null?void 0:F.call(o,a.value))??t(qe,null,null)])]}})]),[[ge("ripple"),e.ripple]])}),{}}}),ue=I({title:String,text:String,bgColor:String,...Ge(),...Ne(),...ze(),...te(),...me(),...pe()},"VExpansionPanel"),Je=h()({name:"VExpansionPanel",props:ue(),emits:{"group:selected":e=>!0},setup(e,l){let{slots:o}=l;const n=Re(e,P),{backgroundColorClasses:r,backgroundColorStyles:p}=ce(e,"bgColor"),{elevationClasses:a}=De(e),{roundedClasses:c}=Le(e),f=S(()=>(n==null?void 0:n.disabled.value)||e.disabled),F=S(()=>n.group.items.value.reduce((m,s,E)=>(n.group.selected.value.includes(s.id)&&m.push(E),m),[])),ve=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&F.value.some(s=>s-m===1)}),fe=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&F.value.some(s=>s-m===-1)});return Pe(P,n),C(()=>{const m=!!(o.text||e.text),s=!!(o.title||e.title),E=D.filterProps(e),xe=q.filterProps(e);return t(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":ve.value,"v-expansion-panel--after-active":fe.value,"v-expansion-panel--disabled":f.value},c.value,r.value,e.class],style:[p.value,e.style]},{default:()=>[t("div",{class:["v-expansion-panel__shadow",...a.value]},null),t(de,{defaults:{VExpansionPanelTitle:{...E},VExpansionPanelText:{...xe}}},{default:()=>{var R;return[s&&t(D,{key:"title"},{default:()=>[o.title?o.title():e.title]}),m&&t(q,{key:"text"},{default:()=>[o.text?o.text():e.text]}),(R=o.default)==null?void 0:R.call(o)]}})]})}),{groupItem:n}}}),Qe=["default","accordion","inset","popout"],Ue=I({flat:Boolean,...He(),...Ae(ue(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Te(),...G(),...te(),variant:{type:String,default:"default",validator:e=>Qe.includes(e)}},"VExpansionPanels"),Se=h()({name:"VExpansionPanels",props:Ue(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:o}=l;const{next:n,prev:r}=Oe(e,P),{themeClasses:p}=be(e),a=S(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return ye({VExpansionPanel:{bgColor:i(e,"bgColor"),collapseIcon:i(e,"collapseIcon"),color:i(e,"color"),eager:i(e,"eager"),elevation:i(e,"elevation"),expandIcon:i(e,"expandIcon"),focusable:i(e,"focusable"),hideActions:i(e,"hideActions"),readonly:i(e,"readonly"),ripple:i(e,"ripple"),rounded:i(e,"rounded"),static:i(e,"static")}}),C(()=>t(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},p.value,a.value,e.class],style:e.style},{default:()=>{var c;return[(c=o.default)==null?void 0:c.call(o,{prev:r,next:n})]}})),{next:n,prev:r}}}),We=ae({name:"FSAccordionPanel",components:{FSRichTextField:re,FSIcon:g,FSSpan:ie,FSText:V,FSCol:se,FSRow:$},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:l}=Ee(),o=l(H.Background),n=l(H.Light),r=S(()=>({"--fs-accordion-panel-padding-title":L(e.paddingTitle),"--fs-accordion-panel-padding-content":L(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":o.base}));return{props:e,style:r}}});function Xe(e,l,o,n,r,p){return u(),v(Je,Ie({class:"fs-accordion-panel",collapseIcon:e.props.collapseIcon,expandIcon:e.props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.props.actionPosition==="start"},e.$attrs),{default:d(()=>[t(D,null,{default:d(({expanded:a,collapseIcon:c,expandIcon:f})=>[t($,{gap:"4px"},{default:d(()=>[e.props.actionPosition==="start"?(u(),v(se,{key:0,width:"hug",align:"center-center"},{default:d(()=>[t(g,{size:"22.5px",icon:a?c:f},null,8,["icon"])]),_:2},1024)):w("",!0),O(e.$slots,"title",{},()=>[t($,null,{default:d(()=>[e.props.prependIcon?(u(),v(g,{key:0},{default:d(()=>[_(B(e.props.prependIcon),1)]),_:1})):w("",!0),t(ie,{class:"fs-accordion-panel-title",lineClamp:e.props.lineClampTitle},{default:d(()=>[_(B(e.props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),t(q,null,{default:d(()=>[O(e.$slots,"content",{},()=>[e.props.variant==="standard"?(u(),v(V,{key:0,lineClamp:e.props.lineClampContent},{default:d(()=>[_(B(e.props.content),1)]),_:1},8,["lineClamp"])):e.props.variant==="rich-text"?(u(),v(re,{key:1,variant:"readonly",modelValue:e.props.content},null,8,["modelValue"])):w("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const k=le(We,[["render",Xe]]),Ye=ae({name:"FSAccordion",setup(){const{getChildren:e}=je();return{getChildren:e}}});function Ze(e,l,o,n,r,p){return u(),v(Se,{variant:"accordion"},{default:d(()=>[(u(!0),he(Ce,null,Ve(e.getChildren(),(a,c)=>(u(),v(ke(a),{key:c}))),128))]),_:1})}const x=le(Ye,[["render",Ze]]),To={title:"Shared/Components/Accordion",component:x,tags:["autodocs"],argTypes:{...Me([Se],x)}},b={render:e=>({components:{FSAccordion:x,FSAccordionPanel:k,FSText:V,FSIcon:g},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          expandIcon="mdi-chevron-left"
          collapseIcon="mdi-chevron-down"
        >
          <template #title>
            <FSText>First panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-emoticon-cool-outline</FSIcon>
            <FSText>Hello there</FSText>
          </template>
        </FSAccordionPanel>
        <FSAccordionPanel
          expandIcon="mdi-chevron-right"
          collapseIcon="mdi-chevron-down"
          actionPosition="start"
        >
          <template #title>
            <FSText>Second panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-emoticon-cool-outline</FSIcon>
            <FSText>Hello there</FSText>
          </template>
        </FSAccordionPanel>
      </FSAccordion>
    `})},y={render:e=>({components:{FSAccordion:x,FSAccordionPanel:k,FSText:V,FSIcon:g,FSButton:Ke},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel>
          <template #title>
            <FSText>Second panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-robot-angry-outline</FSIcon>
            <FSText>General kenobi</FSText>
            <FSButton label="Click here to see more" />
          </template>
        </FSAccordionPanel>
      </FSAccordion>
    `})},T={render:e=>({components:{FSAccordion:x,FSAccordionPanel:k},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
      </FSAccordion>
    `})},A={render:e=>({components:{FSAccordion:x,FSAccordionPanel:k},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    `})},Ao=["SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var z,j,K;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel, FSText, FSIcon },
    setup() {
      return { args };
    },
    template: \`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          expandIcon="mdi-chevron-left"
          collapseIcon="mdi-chevron-down"
        >
          <template #title>
            <FSText>First panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-emoticon-cool-outline</FSIcon>
            <FSText>Hello there</FSText>
          </template>
        </FSAccordionPanel>
        <FSAccordionPanel
          expandIcon="mdi-chevron-right"
          collapseIcon="mdi-chevron-down"
          actionPosition="start"
        >
          <template #title>
            <FSText>Second panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-emoticon-cool-outline</FSIcon>
            <FSText>Hello there</FSText>
          </template>
        </FSAccordionPanel>
      </FSAccordion>
    \`
  })
}`,...(K=(j=b.parameters)==null?void 0:j.docs)==null?void 0:K.source}}};var M,J,Q;y.parameters={...y.parameters,docs:{...(M=y.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel, FSText, FSIcon, FSButton },
    setup() {
      return { args };
    },
    template: \`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel>
          <template #title>
            <FSText>Second panel</FSText>
          </template>
          <template #content>
            <FSIcon>mdi-robot-angry-outline</FSIcon>
            <FSText>General kenobi</FSText>
            <FSButton label="Click here to see more" />
          </template>
        </FSAccordionPanel>
      </FSAccordion>
    \`
  })
}`,...(Q=(J=y.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var U,W,X;T.parameters={...T.parameters,docs:{...(U=T.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel },
    setup() {
      return { args };
    },
    template: \`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
      </FSAccordion>
    \`
  })
}`,...(X=(W=T.parameters)==null?void 0:W.docs)==null?void 0:X.source}}};var Y,Z,ee;A.parameters={...A.parameters,docs:{...(Y=A.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel },
    setup() {
      return { args };
    },
    template: \`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    \`
  })
}`,...(ee=(Z=A.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};export{T as PropPanelOne,A as PropPanelTwo,b as SlotPanelOne,y as SlotPanelTwo,Ao as __namedExportsOrder,To as default};
