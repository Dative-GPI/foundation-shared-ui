import{p as w,aI as L,g as E,G as ce,a as O,b as o,w as de,aZ as ye,I as K,c as P,d as $e,aH as pe,$ as Te,aJ as he,E as Ce,R as c,aG as Ie,br as ke,ag as A,al as y,am as m,ao as l,as as p,aq as _e,F as we,aA as Ee,P as Oe,m as Be,ar as R,ax as U,at as d,au as S,r as B,B as q}from"./iframe-CHdT1Dsh.js";import{u as qe}from"./useSlots-C9B7MCtF.js";import{d as Ge}from"./index-CBbud8R4.js";import{m as Re,u as De}from"./lazy-DjLRdmY-.js";import{b as ue}from"./color-DRFkTEW5.js";import{R as He}from"./index-YDQUipiA.js";import{V as me}from"./VDefaultsProvider-Ddjv852W.js";import{V as Ne}from"./VIcon-B6j4Vz2Z.js";import{u as Le,m as ze}from"./elevation-CjaLGctB.js";import{u as Ke,m as Ue,b as je,a as Je}from"./group-BLl2H1a5.js";import{u as Ze,m as Me}from"./rounded-CgkkBhiK.js";import{F as fe}from"./FSRichTextField-D0nf5X1S.js";import{_ as b}from"./FSIcon-CVpC2YIh.js";import{_ as Se}from"./FSSpan-DOgtGiXg.js";import{_ as x}from"./FSText-jkujOz3O.js";import{F as ve}from"./FSCol-TykoByYv.js";import{_ as D}from"./FSRow-C4Mzg3R8.js";import{u as Qe,C as j}from"./useColors-DcO9tLdB.js";import{s as J}from"./css-D4F6Be9X.js";import{b as We}from"./properties-BMq2UD_t.js";import{_ as Xe}from"./FSButton-DE2717xg.js";import"./preload-helper-Dp1pzeXC.js";import"./size-BDsGud4c.js";import"./FSMarkdownField-Dg9eVrCl.js";import"./FSAutocompleteField-X1icxEVX.js";import"./FSSearchField-BqmCCG5j.js";import"./FSTextField-BMT2L2o3.js";import"./FSBaseField-BiUOwbOl.js";import"./useRules-BvobiXJL.js";import"./VInput-mSPIOScr.js";import"./transition-DigiY9AW.js";import"./density-nJawhpsL.js";import"./useBreakpoints-DPNULOQ8.js";import"./useTextFonts-CWMYelCo.js";import"./attrs-MHE5gvkP.js";import"./VTextField-CjpJLxZ7.js";import"./VField-Dc79OTNM.js";import"./VLabel-Cv-ZJtce.js";import"./loader-DZ3h9BHh.js";import"./VProgressLinear-BeudnimG.js";import"./intersectionObserver-BeJ1z5HJ.js";import"./anchor-B4n-pRPM.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BK0plS3N.js";import"./props-CkbQL5BV.js";import"./FSDialogMenu-BHCNP743.js";import"./FSCard-DR1Ecsgv.js";import"./FSRouterLink-5wM8jwoh.js";import"./VProgressCircular-Dg1_B1gU.js";import"./VDialog-Dcwh8kk_.js";import"./VOverlay-vdqufRfq.js";import"./router-BJ_66DnL.js";import"./scopeId-Bzd1ySwb.js";import"./dialog-transition-CIn-DG6_.js";import"./FSSlideGroup-DdW0G3s5.js";import"./FSButtonNextIcon-C1m9zoxz.js";import"./VSlideGroup-DnKj0cO9.js";import"./VSlideGroupItem-ClF-3XfQ.js";import"./FSToggleSet-B1k-Lysj.js";import"./FSWrapGroup-DyMG4Rgn.js";import"./FSCheckbox--TL5otHD.js";import"./VCheckboxBtn-mMMLpdfE.js";import"./VSelectionControl-CShT1_dL.js";import"./FSFadeOut-CmTR45D5.js";import"./FSLoader-DV8SqFEO.js";import"./FSRadio-EnvGNsmy.js";import"./VSelect-BpH0aFN0.js";import"./VList-D899alZ5.js";import"./border-dd7fQwHN.js";import"./variant-CusdPm6l.js";import"./VImg-yNZvnhdu.js";import"./VMenu-BjTgnYuc.js";import"./filter-sc8W92y7.js";import"./FSMenu-B840i9KW.js";import"./vuetify-CTP8_15k.js";import"./FSTextArea-BhfiyfSx.js";import"./FSMarkdown-DNzVITCI.js";const T=Symbol.for("vuetify:v-expansion-panel"),Pe=w({...L(),...Re()},"VExpansionPanelText"),H=E()({name:"VExpansionPanelText",props:Pe(),setup(e,a){let{slots:t}=a;const n=ce(T);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:i,onAfterLeave:s}=De(e,n.isSelected);return O(()=>o(Ge,{onAfterLeave:s},{default:()=>{var r;return[de(o("div",{class:["v-expansion-panel-text",e.class],style:e.style},[t.default&&i.value&&o("div",{class:"v-expansion-panel-text__wrapper"},[(r=t.default)==null?void 0:r.call(t)])]),[[ye,n.isSelected.value]])]}})),{}}}),xe=w({color:String,expandIcon:{type:K,default:"$expand"},collapseIcon:{type:K,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...L()},"VExpansionPanelTitle"),N=E()({name:"VExpansionPanelTitle",directives:{Ripple:He},props:xe(),setup(e,a){let{slots:t}=a;const n=ce(T);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"color"),r=P(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),f=P(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return O(()=>{var V;return de(o("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},i.value,e.class],style:[s.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[o("span",{class:"v-expansion-panel-title__overlay"},null),(V=t.default)==null?void 0:V.call(t,r.value),!e.hideActions&&o(me,{defaults:{VIcon:{icon:f.value}}},{default:()=>{var $;return[o("span",{class:"v-expansion-panel-title__icon"},[(($=t.actions)==null?void 0:$.call(t,r.value))??o(Ne,null,null)])]}})]),[[$e("ripple"),e.ripple]])}),{}}}),ge=w({title:String,text:String,bgColor:String,...ze(),...Ue(),...Me(),...pe(),...xe(),...Pe()},"VExpansionPanel"),Ye=E()({name:"VExpansionPanel",props:ge(),emits:{"group:selected":e=>!0},setup(e,a){let{slots:t}=a;const n=Ke(e,T),{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"bgColor"),{elevationClasses:r}=Le(e),{roundedClasses:f}=Ze(e),V=P(()=>(n==null?void 0:n.disabled.value)||e.disabled),$=P(()=>n.group.items.value.reduce((v,u,G)=>(n.group.selected.value.includes(u.id)&&v.push(G),v),[])),be=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===1)}),Fe=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===-1)});return Te(T,n),O(()=>{const v=!!(t.text||e.text),u=!!(t.title||e.title),G=N.filterProps(e),Ae=H.filterProps(e);return o(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":be.value,"v-expansion-panel--after-active":Fe.value,"v-expansion-panel--disabled":V.value},f.value,i.value,e.class],style:[s.value,e.style]},{default:()=>[o("div",{class:["v-expansion-panel__shadow",...r.value]},null),o(me,{defaults:{VExpansionPanelTitle:{...G},VExpansionPanelText:{...Ae}}},{default:()=>{var z;return[u&&o(N,{key:"title"},{default:()=>[t.title?t.title():e.title]}),v&&o(H,{key:"text"},{default:()=>[t.text?t.text():e.text]}),(z=t.default)==null?void 0:z.call(t)]}})]})}),{groupItem:n}}}),en=["default","accordion","inset","popout"],nn=w({flat:Boolean,...Je(),...ke(ge(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Ie(),...L(),...pe(),variant:{type:String,default:"default",validator:e=>en.includes(e)}},"VExpansionPanels"),Ve=E()({name:"VExpansionPanels",props:nn(),emits:{"update:modelValue":e=>!0},setup(e,a){let{slots:t}=a;const{next:n,prev:i}=je(e,T),{themeClasses:s}=he(e),r=P(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return Ce({VExpansionPanel:{bgColor:c(e,"bgColor"),collapseIcon:c(e,"collapseIcon"),color:c(e,"color"),eager:c(e,"eager"),elevation:c(e,"elevation"),expandIcon:c(e,"expandIcon"),focusable:c(e,"focusable"),hideActions:c(e,"hideActions"),readonly:c(e,"readonly"),ripple:c(e,"ripple"),rounded:c(e,"rounded"),static:c(e,"static")}}),O(()=>o(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},s.value,r.value,e.class],style:e.style},{default:()=>{var f;return[(f=t.default)==null?void 0:f.call(t,{prev:i,next:n})]}})),{next:n,prev:i}}}),on=A({name:"FSAccordion",setup(){const{getChildren:e}=qe();return{getChildren:e}}});function tn(e,a,t,n,i,s){return p(),m(Ve,{variant:"accordion"},{default:l(()=>[(p(!0),_e(we,null,Ee(e.getChildren(),(r,f)=>(p(),m(Oe(r),{key:f}))),128))]),_:1})}const g=y(on,[["render",tn]]),an=A({name:"FSAccordionPanel",components:{FSRichTextField:fe,FSIcon:b,FSSpan:Se,FSText:x,FSCol:ve,FSRow:D},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:a}=Qe(),t=a(j.Background),n=a(j.Light),i=P(()=>({"--fs-accordion-panel-padding-title":J(e.paddingTitle),"--fs-accordion-panel-padding-content":J(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":t.base}));return{props:e,style:i}}});function ln(e,a,t,n,i,s){return p(),m(Ye,Be({class:"fs-accordion-panel",collapseIcon:e.props.collapseIcon,expandIcon:e.props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.props.actionPosition==="start"},e.$attrs),{default:l(()=>[o(N,null,{default:l(({expanded:r,collapseIcon:f,expandIcon:V})=>[o(D,{gap:"4px"},{default:l(()=>[e.props.actionPosition==="start"?(p(),m(ve,{key:0,width:"hug",align:"center-center"},{default:l(()=>[o(b,{size:"22.5px",icon:r?f:V},null,8,["icon"])]),_:2},1024)):R("",!0),U(e.$slots,"title",{},()=>[o(D,null,{default:l(()=>[e.props.prependIcon?(p(),m(b,{key:0},{default:l(()=>[d(S(e.props.prependIcon),1)]),_:1})):R("",!0),o(Se,{class:"fs-accordion-panel-title",lineClamp:e.props.lineClampTitle},{default:l(()=>[d(S(e.props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),o(H,null,{default:l(()=>[U(e.$slots,"content",{},()=>[e.props.variant==="standard"?(p(),m(x,{key:0,lineClamp:e.props.lineClampContent},{default:l(()=>[d(S(e.props.content),1)]),_:1},8,["lineClamp"])):e.props.variant==="rich-text"?(p(),m(fe,{key:1,variant:"readonly",modelValue:e.props.content},null,8,["modelValue"])):R("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const F=y(an,[["render",ln]]),rn=A({name:"AccordionSlotPanelOne",setup(){return{modelValue:B(null)}}});function sn(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,{expandIcon:"mdi-chevron-left",collapseIcon:"mdi-chevron-down"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.first-panel","First panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[1]||(a[1]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1}),o(F,{expandIcon:"mdi-chevron-right",collapseIcon:"mdi-chevron-down",actionPosition:"start"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.second-panel","Second panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[2]||(a[2]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1})]),_:1},8,["modelValue"])}const cn=y(rn,[["render",sn]]),dn=`<template>
  <FSAccordion
    v-model="modelValue"
  >
    <FSAccordionPanel
      expandIcon="mdi-chevron-left"
      collapseIcon="mdi-chevron-down"
    >
      <template
        #title
      >
        <FSText>
          {{ $tr("ui.examples.first-panel", "First panel") }}
        </FSText>
      </template>
      <template
        #content
      >
        <FSIcon>
          mdi-emoticon-cool-outline
        </FSIcon>
        <FSText>
          {{ $tr("ui.examples.hello-there", "Hello there") }}
        </FSText>
      </template>
    </FSAccordionPanel>
    <FSAccordionPanel
      expandIcon="mdi-chevron-right"
      collapseIcon="mdi-chevron-down"
      actionPosition="start"
    >
      <template
        #title
      >
        <FSText>
          {{ $tr("ui.examples.second-panel", "Second panel") }}
        </FSText>
      </template>
      <template
        #content
      >
        <FSIcon>
          mdi-emoticon-cool-outline
        </FSIcon>
        <FSText>
          {{ $tr("ui.examples.hello-there", "Hello there") }}
        </FSText>
      </template>
    </FSAccordionPanel>
  </FSAccordion>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AccordionSlotPanelOne",
  setup() {
    const modelValue = ref<number | null>(null);

    return {
      modelValue
    };
  }
});
<\/script>
`,pn=A({name:"AccordionSlotPanelTwo",setup(){return{modelValue:B(null)}}});function un(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,null,{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.second-panel","Second panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[1]||(a[1]=[d(" mdi-robot-angry-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.general-kenobi","General kenobi")),1)]),_:1}),o(Xe,{label:e.$tr("ui.examples.click-here-to-see-more","Click here to see more")},null,8,["label"])]),_:1})]),_:1},8,["modelValue"])}const mn=y(pn,[["render",un]]),fn=`<template>
  <FSAccordion
    v-model="modelValue"
  >
    <FSAccordionPanel>
      <template
        #title
      >
        <FSText>
          {{ $tr("ui.examples.second-panel", "Second panel") }}
        </FSText>
      </template>
      <template
        #content
      >
        <FSIcon>
          mdi-robot-angry-outline
        </FSIcon>
        <FSText>
          {{ $tr("ui.examples.general-kenobi", "General kenobi") }}
        </FSText>
        <FSButton
          :label="$tr('ui.examples.click-here-to-see-more', 'Click here to see more')"
        />
      </template>
    </FSAccordionPanel>
  </FSAccordion>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AccordionSlotPanelTwo",
  setup() {
    const modelValue = ref<number | null>(null);

    return {
      modelValue
    };
  }
});
<\/script>
`,Sn=A({name:"AccordionPropPanelOne",setup(){return{modelValue:B(null)}}});function vn(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,{title:e.$tr("ui.examples.first-panel","First panel"),content:"Hello there"},null,8,["title"])]),_:1},8,["modelValue"])}const Pn=y(Sn,[["render",vn]]),xn=`<template>
  <FSAccordion
    v-model="modelValue"
  >
    <FSAccordionPanel
      :title="$tr('ui.examples.first-panel', 'First panel')"
      content="Hello there"
    />
  </FSAccordion>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AccordionPropPanelOne",
  setup() {
    const modelValue = ref<number | null>(null);

    return {
      modelValue
    };
  }
});
<\/script>
`,gn=A({name:"AccordionPropPanelTwo",setup(){return{modelValue:B(null)}}});function Vn(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,{title:e.$tr("ui.examples.second-panel","Second panel"),content:"General Kenobi"},null,8,["title"])]),_:1},8,["modelValue"])}const bn=y(gn,[["render",Vn]]),Fn=`<template>
  <FSAccordion
    v-model="modelValue"
  >
    <FSAccordionPanel
      :title="$tr('ui.examples.second-panel', 'Second panel')"
      content="General Kenobi"
    />
  </FSAccordion>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";

export default defineComponent({
  name: "AccordionPropPanelTwo",
  setup() {
    const modelValue = ref<number | null>(null);

    return {
      modelValue
    };
  }
});
<\/script>
`,Zo={title:"Shared/Components/Accordion",component:g,tags:["autodocs"],argTypes:{...We([Ve],g)}},h={render:e=>({components:{FSAccordion:g,FSAccordionPanel:F},setup(){return{args:e}},template:`
      <FSAccordion
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    `})},C={render:()=>q(cn),parameters:{controls:{disable:!0},docs:{source:{code:dn}}}},I={render:()=>q(mn),parameters:{controls:{disable:!0},docs:{source:{code:fn}}}},k={render:()=>q(Pn),parameters:{controls:{disable:!0},docs:{source:{code:xn}}}},_={render:()=>q(bn),parameters:{controls:{disable:!0},docs:{source:{code:Fn}}}},Mo=["Default","SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var Z,M,Q;h.parameters={...h.parameters,docs:{...(Z=h.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSAccordion, FSAccordionPanel },
    setup() {
      return { args };
    },
    template: \`
      <FSAccordion
        v-bind="args"
      >
        <FSAccordionPanel
          title="First panel"
          content="Hello there"
        />
        <FSAccordionPanel
          title="Second panel"
          content="General Kenobi"
        />
      </FSAccordion>
    \`
  })
}`,...(Q=(M=h.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};var W,X,Y;C.parameters={...C.parameters,docs:{...(W=C.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelOneSource } } }
}`,...(Y=(X=C.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var ee,ne,oe;I.parameters={...I.parameters,docs:{...(ee=I.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelTwoSource } } }
}`,...(oe=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var te,ae,le;k.parameters={...k.parameters,docs:{...(te=k.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelOneSource } } }
}`,...(le=(ae=k.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var re,ie,se;_.parameters={..._.parameters,docs:{...(re=_.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelTwoSource } } }
}`,...(se=(ie=_.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};export{h as Default,k as PropPanelOne,_ as PropPanelTwo,C as SlotPanelOne,I as SlotPanelTwo,Mo as __namedExportsOrder,Zo as default};
