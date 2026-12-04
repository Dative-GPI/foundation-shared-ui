import{p as I,aC as D,g as h,E as te,a as C,b as t,w as ae,b9 as Fe,I as O,c as S,d as ge,aB as le,$ as Pe,aD as be,D as ye,O as i,aA as Te,bq as Ae,aa as re,ag as ie,ah as f,aj as d,m as Ie,an as H,ao as u,am as _,at as L,ap as w,aq as B,al as he,F as Ce,ay as Ve,M as ke}from"./iframe-o7GgpNdu.js";import{F as Ee}from"./FSRichTextField-D6UHsCd0.js";import{F as g}from"./FSIcon-isME0-an.js";import{_ as se}from"./FSSpan-Cp8O4g9-.js";import{F as G}from"./FSText-D0dKs_t9.js";import{F as ce}from"./FSCol-CBBt1YBe.js";import{F as $}from"./FSRow-DM2IM-Hj.js";import{u as _e,C as z}from"./useColors-BNi1wxOe.js";import{s as j}from"./css-A97KoUEy.js";import{d as we}from"./index-gJ20pEED.js";import{m as Be,u as $e}from"./lazy-CcKdUnD5.js";import{b as de}from"./color-DDM4Y9pa.js";import{R as qe}from"./index-2ij-qyu-.js";import{V as pe}from"./VDefaultsProvider-5t0ixeJt.js";import{V as Re}from"./VIcon-D02Iicnb.js";import{u as De,m as Ge}from"./elevation-B_fVqdLU.js";import{u as Ne,m as Oe,b as He,a as Le}from"./group-vCi1fCL6.js";import{u as ze,m as je}from"./rounded-Cvb6P2KU.js";import{u as Ke}from"./useSlots-CjW_5Cz9.js";import{F as Me}from"./FSButton-CLru_L5p.js";import{b as Je}from"./properties-Qw-O9fbT.js";import"./preload-helper-Dp1pzeXC.js";import"./FSAutocompleteField-ew6PY6s2.js";import"./FSSearchField-lme8CPHi.js";import"./FSTextField-D3vmmlPh.js";import"./FSBaseField-CStME5XA.js";import"./useBreakpoints-6tUIJjJR.js";import"./useRules-CGVwkWbl.js";import"./attrs-MHE5gvkP.js";import"./VTextField-t15LRDsE.js";import"./VField-DONdCVzH.js";import"./transition-D10ufFqv.js";import"./VLabel-DAzXnBvd.js";import"./VInput-A5Fv9amJ.js";import"./density-CZHwXjVL.js";import"./loader-BSh9PpMF.js";import"./VProgressLinear-DEDWrNei.js";import"./intersectionObserver-DX81dqJW.js";import"./anchor-CyDNMOHR.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-XlQsFLJ6.js";import"./FSRouterLink-BG_A7DIL.js";import"./size-DhAKDz45.js";import"./FSCard-Ddd0yIaT.js";import"./VProgressCircular-CtxYPqn-.js";import"./FSDialogMenu-u4kPDm1W.js";import"./VDialog-BixeFGuK.js";import"./VOverlay-DI2MrZW_.js";import"./router-DcfpD76d.js";import"./scopeId-Dii2pI2k.js";import"./dialog-transition-BPKwZFaQ.js";import"./FSSlideGroup-BvUPanh2.js";import"./FSButtonNextIcon-Cbh3apXY.js";import"./VSlideGroup-DzDDalKl.js";import"./VSlideGroupItem-Cazg-bbS.js";import"./FSToggleSet-CIrxWXhC.js";import"./FSWrapGroup-CCpx1n5B.js";import"./FSCheckbox-BwrE-0eJ.js";import"./VCheckboxBtn-BtLHiER_.js";import"./VSelectionControl-DO2DSXVc.js";import"./FSFadeOut-Dc3RHuYd.js";import"./FSLoader-DdvCd2sP.js";import"./FSRadio-D9AFPEDd.js";import"./VSelect-A4swySij.js";import"./VList-qWXOEiH5.js";import"./border-3XQmQahu.js";import"./variant-CODucLhw.js";import"./VImg-C3IHoHl8.js";import"./VDivider-AS6PsRxR.js";import"./VMenu-Dl9OL8OS.js";import"./filter-BOZcc_uL.js";import"./FSMenu-CJeGlHP2.js";import"./FSTextArea-DJ6GAv64.js";import"./FSMarkdown-CnKpLE_6.js";const P=Symbol.for("vuetify:v-expansion-panel"),me=I({...D(),...Be()},"VExpansionPanelText"),q=h()({name:"VExpansionPanelText",props:me(),setup(e,l){let{slots:o}=l;const n=te(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:r,onAfterLeave:p}=$e(e,n.isSelected);return C(()=>t(we,{onAfterLeave:p},{default:()=>{var a;return[ae(t("div",{class:["v-expansion-panel-text",e.class],style:e.style},[o.default&&r.value&&t("div",{class:"v-expansion-panel-text__wrapper"},[(a=o.default)==null?void 0:a.call(o)])]),[[Fe,n.isSelected.value]])]}})),{}}}),ue=I({color:String,expandIcon:{type:O,default:"$expand"},collapseIcon:{type:O,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...D()},"VExpansionPanelTitle"),R=h()({name:"VExpansionPanelTitle",directives:{Ripple:qe},props:ue(),setup(e,l){let{slots:o}=l;const n=te(P);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:r,backgroundColorStyles:p}=de(e,"color"),a=S(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),c=S(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return C(()=>{var x;return ae(t("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},r.value,e.class],style:[p.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[t("span",{class:"v-expansion-panel-title__overlay"},null),(x=o.default)==null?void 0:x.call(o,a.value),!e.hideActions&&t(pe,{defaults:{VIcon:{icon:c.value}}},{default:()=>{var v;return[t("span",{class:"v-expansion-panel-title__icon"},[((v=o.actions)==null?void 0:v.call(o,a.value))??t(Re,null,null)])]}})]),[[ge("ripple"),e.ripple]])}),{}}}),Se=I({title:String,text:String,bgColor:String,...Ge(),...Oe(),...je(),...le(),...ue(),...me()},"VExpansionPanel"),Qe=h()({name:"VExpansionPanel",props:Se(),emits:{"group:selected":e=>!0},setup(e,l){let{slots:o}=l;const n=Ne(e,P),{backgroundColorClasses:r,backgroundColorStyles:p}=de(e,"bgColor"),{elevationClasses:a}=De(e),{roundedClasses:c}=ze(e),x=S(()=>(n==null?void 0:n.disabled.value)||e.disabled),v=S(()=>n.group.items.value.reduce((m,s,E)=>(n.group.selected.value.includes(s.id)&&m.push(E),m),[])),k=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&v.value.some(s=>s-m===1)}),fe=S(()=>{const m=n.group.items.value.findIndex(s=>s.id===n.id);return!n.isSelected.value&&v.value.some(s=>s-m===-1)});return Pe(P,n),C(()=>{const m=!!(o.text||e.text),s=!!(o.title||e.title),E=R.filterProps(e),xe=q.filterProps(e);return t(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":k.value,"v-expansion-panel--after-active":fe.value,"v-expansion-panel--disabled":x.value},c.value,r.value,e.class],style:[p.value,e.style]},{default:()=>[t("div",{class:["v-expansion-panel__shadow",...a.value]},null),t(pe,{defaults:{VExpansionPanelTitle:{...E},VExpansionPanelText:{...xe}}},{default:()=>{var N;return[s&&t(R,{key:"title"},{default:()=>[o.title?o.title():e.title]}),m&&t(q,{key:"text"},{default:()=>[o.text?o.text():e.text]}),(N=o.default)==null?void 0:N.call(o)]}})]})}),{groupItem:n}}}),Ue=["default","accordion","inset","popout"],We=I({flat:Boolean,...Le(),...Ae(Se(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Te(),...D(),...le(),variant:{type:String,default:"default",validator:e=>Ue.includes(e)}},"VExpansionPanels"),ve=h()({name:"VExpansionPanels",props:We(),emits:{"update:modelValue":e=>!0},setup(e,l){let{slots:o}=l;const{next:n,prev:r}=He(e,P),{themeClasses:p}=be(e),a=S(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return ye({VExpansionPanel:{bgColor:i(e,"bgColor"),collapseIcon:i(e,"collapseIcon"),color:i(e,"color"),eager:i(e,"eager"),elevation:i(e,"elevation"),expandIcon:i(e,"expandIcon"),focusable:i(e,"focusable"),hideActions:i(e,"hideActions"),readonly:i(e,"readonly"),ripple:i(e,"ripple"),rounded:i(e,"rounded"),static:i(e,"static")}}),C(()=>t(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},p.value,a.value,e.class],style:e.style},{default:()=>{var c;return[(c=o.default)==null?void 0:c.call(o,{prev:r,next:n})]}})),{next:n,prev:r}}}),Xe=re({name:"FSAccordionPanel",components:{FSRichTextField:Ee,FSIcon:g,FSSpan:se,FSText:G,FSCol:ce,FSRow:$},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:l}=_e(),o=l(z.Background),n=l(z.Light),r=S(()=>({"--fs-accordion-panel-padding-title":j(e.paddingTitle),"--fs-accordion-panel-padding-content":j(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":o.base}));return{props:e,style:r}}});function Ye(e,l,o,n,r,p){const a=H("FSText"),c=H("FSRichTextField");return u(),f(Qe,Ie({class:"fs-accordion-panel",collapseIcon:e.props.collapseIcon,expandIcon:e.props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.props.actionPosition==="start"},e.$attrs),{default:d(()=>[t(R,null,{default:d(({expanded:x,collapseIcon:v,expandIcon:k})=>[t($,{gap:"4px"},{default:d(()=>[e.props.actionPosition==="start"?(u(),f(ce,{key:0,width:"hug",align:"center-center"},{default:d(()=>[t(g,{size:"22.5px",icon:x?v:k},null,8,["icon"])]),_:2},1024)):_("",!0),L(e.$slots,"title",{},()=>[t($,null,{default:d(()=>[e.props.prependIcon?(u(),f(g,{key:0},{default:d(()=>[w(B(e.props.prependIcon),1)]),_:1})):_("",!0),t(se,{class:"fs-accordion-panel-title",lineClamp:e.props.lineClampTitle},{default:d(()=>[w(B(e.props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),t(q,null,{default:d(()=>[L(e.$slots,"content",{},()=>[e.props.variant==="standard"?(u(),f(a,{key:0,lineClamp:e.props.lineClampContent},{default:d(()=>[w(B(e.props.content),1)]),_:1},8,["lineClamp"])):e.props.variant==="rich-text"?(u(),f(c,{key:1,variant:"readonly",modelValue:e.props.content},null,8,["modelValue"])):_("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const V=ie(Xe,[["render",Ye]]),Ze=re({name:"FSAccordion",setup(){const{getChildren:e}=Ke();return{getChildren:e}}});function en(e,l,o,n,r,p){return u(),f(ve,{variant:"accordion"},{default:d(()=>[(u(!0),he(Ce,null,Ve(e.getChildren(),(a,c)=>(u(),f(ke(a),{key:c}))),128))]),_:1})}const F=ie(Ze,[["render",en]]),Ao={title:"Shared/Components/Accordion",component:F,tags:["autodocs"],argTypes:{...Je([ve],F)}},b={render:e=>({components:{FSAccordion:F,FSAccordionPanel:V,FSText:G,FSIcon:g},setup(){return{args:e}},template:`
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
    `})},Io=["SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var K,M,J;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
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
}`,...(oe=(ne=A.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};export{T as PropPanelOne,A as PropPanelTwo,b as SlotPanelOne,y as SlotPanelTwo,Io as __namedExportsOrder,Ao as default};
