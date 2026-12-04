import{p as I,aC as D,g as h,E as te,a as C,b as t,w as ae,b9 as Fe,I as O,c as S,d as ge,aB as le,$ as Pe,aD as be,D as ye,O as r,aA as Te,bq as Ae,af as re,ag as ie,ah as f,aj as d,m as Ie,an as H,ao as u,am as E,at as L,ap as _,aq as w,al as he,F as Ce,ay as Ve,M as ke}from"./iframe-C6XcUpek.js";import{F as $e}from"./FSRichTextField-RIqTivQv.js";import{F as g}from"./FSIcon-BJ6xlTRl.js";import{_ as se}from"./FSSpan-CZVQP_Q4.js";import{F as G}from"./FSText-ByvVNocT.js";import{F as ce}from"./FSCol-D0cfG9wp.js";import{F as B}from"./FSRow-DTqjarAx.js";import{u as Ee,C as z}from"./useColors-B7w7mNm3.js";import{s as j}from"./css-DRrVMwlv.js";import{d as _e}from"./index-CQnHMG20.js";import{m as we,u as Be}from"./lazy-dbb2aW4f.js";import{b as de}from"./color-tFOZ4N26.js";import{R as qe}from"./index-V1uoEC5M.js";import{V as pe}from"./VDefaultsProvider-CAo0xeaA.js";import{V as Re}from"./VIcon-CP--Ny1S.js";import{u as De,m as Ge}from"./elevation-DRkgCbs_.js";import{u as Ne,m as Oe,b as He,a as Le}from"./group-BZ-gnG0e.js";import{u as ze,m as je}from"./rounded-BWTlvFTj.js";import{u as Ke}from"./useSlots-q4jxVzfx.js";import{F as Me}from"./FSButton-B20F41Dg.js";import{b as Je}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-BYtu5uwB.js";import"./FSSearchField-B6USTu7q.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./useBreakpoints-jluQhiiN.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./transition-CmB_j7Dq.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./intersectionObserver-3urkT1sl.js";import"./anchor-DV1FndHI.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CuNRufVb.js";import"./FSRouterLink-C1FAT5Cs.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./FSDialogMenu-Du2tv76z.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./dialog-transition-C4wsq7PL.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./VSlideGroup-CQDjKM_t.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./filter-Dw9O-nCm.js";import"./FSMenu-uubLqN6p.js";import"./FSTextArea-Uu2IXR0_.js";import"./FSMarkdown-DUde90t8.js";const P=Symbol.for("vuetify:v-expansion-panel"),me=I({...D(),...we()},"VExpansionPanelText"),q=h()({name:"VExpansionPanelText",props:me(),setup(e,l){let{slots:o}=l;const n=te(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:i,onAfterLeave:p}=Be(e,n.isSelected);return C(()=>t(_e,{onAfterLeave:p},{default:()=>{var a;return[ae(t("div",{class:["v-expansion-panel-text",e.class],style:e.style},[o.default&&i.value&&t("div",{class:"v-expansion-panel-text__wrapper"},[(a=o.default)==null?void 0:a.call(o)])]),[[Fe,n.isSelected.value]])]}})),{}}}),ue=I({color:String,expandIcon:{type:O,default:"$expand"},collapseIcon:{type:O,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...D()},"VExpansionPanelTitle"),R=h()({name:"VExpansionPanelTitle",directives:{Ripple:qe},props:ue(),setup(e,l){let{slots:o}=l;const n=te(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:i,backgroundColorStyles:p}=de(e,"color"),a=S(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),c=S(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return C(()=>{var x;return ae(t("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},i.value,e.class],style:[p.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[t("span",{class:"v-expansion-panel-title__overlay"},null),(x=o.default)==null?void 0:x.call(o,a.value),!e.hideActions&&t(pe,{defaults:{VIcon:{icon:c.value}}},{default:()=>{var v;return[t("span",{class:"v-expansion-panel-title__icon"},[((v=o.actions)==null?void 0:v.call(o,a.value))??t(Re,null,null)])]}})]),[[ge("ripple"),e.ripple]])}),{}}}),Se=I({title:String,text:String,bgColor:String,...Ge(),...Oe(),...je(),...le(),...ue(),...me()},"VExpansionPanel"),Qe=h()({name:"VExpansionPanel",props:Se(),emits:{"group:selected":e=>!0},setup(e,l){let{slots:o}=l;const n=Ne(e,P),{backgroundColorClasses:i,backgroundColorStyles:p}=de(e,"bgColor"),{elevationClasses:a}=De(e),{roundedClasses:c}=ze(e),x=S(()=>(n==null?void 0:n.disabled.value)||e.disabled),v=S(()=>n.group.items.value.reduce((m,s,$)=>(n.group.selected.value.includes(s.id)&&m.push($),m),[])),k=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&v.value.some(s=>s-m===1)}),fe=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&v.value.some(s=>s-m===-1)});return Pe(P,n),C(()=>{const m=!!(o.text||e.text),s=!!(o.title||e.title),$=R.filterProps(e),xe=q.filterProps(e);return t(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":k.value,"v-expansion-panel--after-active":fe.value,"v-expansion-panel--disabled":x.value},c.value,i.value,e.class],style:[p.value,e.style]},{default:()=>[t("div",{class:["v-expansion-panel__shadow",...a.value]},null),t(pe,{defaults:{VExpansionPanelTitle:{...$},VExpansionPanelText:{...xe}}},{default:()=>{var N;return[s&&t(R,{key:"title"},{default:()=>[o.title?o.title():e.title]}),m&&t(q,{key:"text"},{default:()=>[o.text?o.text():e.text]}),(N=o.default)==null?void 0:N.call(o)]}})]})}),{groupItem:n}}}),Ue=["default","accordion","inset","popout"],We=I({flat:Boolean,...Le(),...Ae(Se(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Te(),...D(),...le(),variant:{type:String,default:"default",validator:e=>Ue.includes(e)}},"VExpansionPanels"),ve=h()({name:"VExpansionPanels",props:We(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:o}=l;const{next:n,prev:i}=He(e,P),{themeClasses:p}=be(e),a=S(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return ye({VExpansionPanel:{bgColor:r(e,"bgColor"),collapseIcon:r(e,"collapseIcon"),color:r(e,"color"),eager:r(e,"eager"),elevation:r(e,"elevation"),expandIcon:r(e,"expandIcon"),focusable:r(e,"focusable"),hideActions:r(e,"hideActions"),readonly:r(e,"readonly"),ripple:r(e,"ripple"),rounded:r(e,"rounded"),static:r(e,"static")}}),C(()=>t(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},p.value,a.value,e.class],style:e.style},{default:()=>{var c;return[(c=o.default)==null?void 0:c.call(o,{prev:i,next:n})]}})),{next:n,prev:i}}}),Xe=re({name:"FSAccordionPanel",components:{FSRichTextField:$e,FSIcon:g,FSSpan:se,FSText:G,FSCol:ce,FSRow:B},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:l}=Ee(),o=l(z.Background),n=l(z.Light);return{style:S(()=>({"--fs-accordion-panel-padding-title":j(e.paddingTitle),"--fs-accordion-panel-padding-content":j(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":o.base}))}}});function Ye(e,l,o,n,i,p){const a=H("FSText"),c=H("FSRichTextField");return u(),f(Qe,Ie({class:"fs-accordion-panel",collapseIcon:e.$props.collapseIcon,expandIcon:e.$props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.$props.actionPosition==="start"},e.$attrs),{default:d(()=>[t(R,null,{default:d(({expanded:x,collapseIcon:v,expandIcon:k})=>[t(B,{gap:"4px"},{default:d(()=>[e.$props.actionPosition==="start"?(u(),f(ce,{key:0,width:"hug",align:"center-center"},{default:d(()=>[t(g,{size:"22.5px",icon:x?v:k},null,8,["icon"])]),_:2},1024)):E("",!0),L(e.$slots,"title",{},()=>[t(B,null,{default:d(()=>[e.$props.prependIcon?(u(),f(g,{key:0},{default:d(()=>[_(w(e.$props.prependIcon),1)]),_:1})):E("",!0),t(se,{class:"fs-accordion-panel-title",lineClamp:e.$props.lineClampTitle},{default:d(()=>[_(w(e.$props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),t(q,null,{default:d(()=>[L(e.$slots,"content",{},()=>[e.$props.variant==="standard"?(u(),f(a,{key:0,lineClamp:e.$props.lineClampContent},{default:d(()=>[_(w(e.$props.content),1)]),_:1},8,["lineClamp"])):e.$props.variant==="rich-text"?(u(),f(c,{key:1,variant:"readonly",modelValue:e.$props.content},null,8,["modelValue"])):E("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const V=ie(Xe,[["render",Ye]]),Ze=re({name:"FSAccordion",setup(){const{getChildren:e}=Ke();return{getChildren:e}}});function en(e,l,o,n,i,p){return u(),f(ve,{variant:"accordion"},{default:d(()=>[(u(!0),he(Ce,null,Ve(e.getChildren(),(a,c)=>(u(),f(ke(a),{key:c}))),128))]),_:1})}const F=ie(Ze,[["render",en]]),To={title:"Shared/Components/Accordion",component:F,tags:["autodocs"],argTypes:{...Je([ve],F)}},b={render:e=>({components:{FSAccordion:F,FSAccordionPanel:V,FSText:G,FSIcon:g},setup(){return{args:e}},template:`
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
    `})},y={render:e=>({components:{FSAccordion:F,FSAccordionPanel:V,FSText:G,FSIcon:g,FSButton:Me},setup(){return{args:e}},template:`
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
    `})},T={render:e=>({components:{FSAccordion:F,FSAccordionPanel:V},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
      </FSAccordion>
    `})},A={render:e=>({components:{FSAccordion:F,FSAccordionPanel:V},setup(){return{args:e}},template:`
      <FSAccordion
        v-model="args.modelValue"
        v-bind="args"
      >
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    `})},Ao=["SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var K,M,J;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(J=(M=b.parameters)==null?void 0:M.docs)==null?void 0:J.source}}};var Q,U,W;y.parameters={...y.parameters,docs:{...(Q=y.parameters)==null?void 0:Q.docs,source:{originalSource:`{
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
}`,...(W=(U=y.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var X,Y,Z;T.parameters={...T.parameters,docs:{...(X=T.parameters)==null?void 0:X.docs,source:{originalSource:`{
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
}`,...(Z=(Y=T.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ne,oe;A.parameters={...A.parameters,docs:{...(ee=A.parameters)==null?void 0:ee.docs,source:{originalSource:`{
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
}`,...(oe=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};export{T as PropPanelOne,A as PropPanelTwo,b as SlotPanelOne,y as SlotPanelTwo,Ao as __namedExportsOrder,To as default};
