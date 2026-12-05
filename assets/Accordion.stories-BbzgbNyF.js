import{p as E,aC as L,g as _,E as ce,a as O,b as o,w as de,ba as ye,I as K,c as P,d as $e,aB as pe,$ as he,aD as Te,D as Ce,O as c,aA as Ie,bl as ke,aa as A,ag as y,ah as m,aj as l,an as p,al as we,F as Ee,av as _e,M as Oe,m as Be,am as G,as as U,ao as d,ap as S,r as B,A as q}from"./iframe-Cj2ttLEu.js";import{u as qe}from"./useSlots-BCLRn2H4.js";import{d as De}from"./index-CrqLqI5l.js";import{m as Ge,u as He}from"./lazy-CGIAKWhl.js";import{b as ue}from"./color-Bv9JFTUI.js";import{R as Re}from"./index-BUVokY3D.js";import{V as me}from"./VDefaultsProvider-tu-Vxr-2.js";import{V as Ne}from"./VIcon-CWaX5SSm.js";import{u as Le,m as ze}from"./elevation-DFd_OhsK.js";import{u as Ke,m as Ue,b as je,a as Me}from"./group-BBzqqZdw.js";import{u as Je,m as Qe}from"./rounded-v9l-in7i.js";import{F as fe}from"./FSRichTextField-BdSAzN1z.js";import{F as b}from"./FSIcon-BBsQHmYN.js";import{_ as Se}from"./FSSpan-DOE4Ga_2.js";import{F as x}from"./FSText-CsyEJBoc.js";import{F as ve}from"./FSCol-DHHZv121.js";import{F as H}from"./FSRow-BSlmTsCq.js";import{u as We,C as j}from"./useColors-nOdo2XZ2.js";import{s as M}from"./css-DsfpuPmX.js";import{b as Xe}from"./properties-Qw-O9fbT.js";import{F as Ye}from"./FSButton-rojmkbRL.js";import"./preload-helper-Dp1pzeXC.js";import"./size-Bbp2depq.js";import"./FSAutocompleteField-DzeyOuYL.js";import"./FSSearchField-kUVy8Hq2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./useBreakpoints-AKP3XcxB.js";import"./useRules-BLoUbczm.js";import"./attrs-MHE5gvkP.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./transition-CN7hegjx.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./intersectionObserver-Dj6ccKpx.js";import"./anchor-CQvTtae8.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-BbGajGbl.js";import"./FSRouterLink-BFYwQFcw.js";import"./FSCard-CxEDYwGB.js";import"./VProgressCircular-Dhcfg2kl.js";import"./FSDialogMenu-BDoQNSQE.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./dialog-transition-dTKbjZ-1.js";import"./FSSlideGroup-D5elD6ZD.js";import"./FSButtonNextIcon-DHVwtzjq.js";import"./VSlideGroup-DJN6PIG2.js";import"./VSlideGroupItem-CAnppEGw.js";import"./FSToggleSet-BTK0xCRg.js";import"./FSWrapGroup-B6uuRrjx.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSLoader-B_kONFug.js";import"./FSRadio-BUPEtPTQ.js";import"./VSelect-BkwuCpOB.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VMenu-CVjtczrw.js";import"./filter-D4WrW7qZ.js";import"./FSMenu-C3RA8a69.js";import"./FSTextArea-B_Z8iiKh.js";import"./FSMarkdown-gc2pNUsy.js";const h=Symbol.for("vuetify:v-expansion-panel"),Pe=E({...L(),...Ge()},"VExpansionPanelText"),R=_()({name:"VExpansionPanelText",props:Pe(),setup(e,a){let{slots:t}=a;const n=ce(h);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:i,onAfterLeave:s}=He(e,n.isSelected);return O(()=>o(De,{onAfterLeave:s},{default:()=>{var r;return[de(o("div",{class:["v-expansion-panel-text",e.class],style:e.style},[t.default&&i.value&&o("div",{class:"v-expansion-panel-text__wrapper"},[(r=t.default)==null?void 0:r.call(t)])]),[[ye,n.isSelected.value]])]}})),{}}}),xe=E({color:String,expandIcon:{type:K,default:"$expand"},collapseIcon:{type:K,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...L()},"VExpansionPanelTitle"),N=_()({name:"VExpansionPanelTitle",directives:{Ripple:Re},props:xe(),setup(e,a){let{slots:t}=a;const n=ce(h);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"color"),r=P(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),f=P(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return O(()=>{var V;return de(o("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},i.value,e.class],style:[s.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[o("span",{class:"v-expansion-panel-title__overlay"},null),(V=t.default)==null?void 0:V.call(t,r.value),!e.hideActions&&o(me,{defaults:{VIcon:{icon:f.value}}},{default:()=>{var $;return[o("span",{class:"v-expansion-panel-title__icon"},[(($=t.actions)==null?void 0:$.call(t,r.value))??o(Ne,null,null)])]}})]),[[$e("ripple"),e.ripple]])}),{}}}),ge=E({title:String,text:String,bgColor:String,...ze(),...Ue(),...Qe(),...pe(),...xe(),...Pe()},"VExpansionPanel"),Ze=_()({name:"VExpansionPanel",props:ge(),emits:{"group:selected":e=>!0},setup(e,a){let{slots:t}=a;const n=Ke(e,h),{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"bgColor"),{elevationClasses:r}=Le(e),{roundedClasses:f}=Je(e),V=P(()=>(n==null?void 0:n.disabled.value)||e.disabled),$=P(()=>n.group.items.value.reduce((v,u,D)=>(n.group.selected.value.includes(u.id)&&v.push(D),v),[])),be=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===1)}),Fe=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===-1)});return he(h,n),O(()=>{const v=!!(t.text||e.text),u=!!(t.title||e.title),D=N.filterProps(e),Ae=R.filterProps(e);return o(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":be.value,"v-expansion-panel--after-active":Fe.value,"v-expansion-panel--disabled":V.value},f.value,i.value,e.class],style:[s.value,e.style]},{default:()=>[o("div",{class:["v-expansion-panel__shadow",...r.value]},null),o(me,{defaults:{VExpansionPanelTitle:{...D},VExpansionPanelText:{...Ae}}},{default:()=>{var z;return[u&&o(N,{key:"title"},{default:()=>[t.title?t.title():e.title]}),v&&o(R,{key:"text"},{default:()=>[t.text?t.text():e.text]}),(z=t.default)==null?void 0:z.call(t)]}})]})}),{groupItem:n}}}),en=["default","accordion","inset","popout"],nn=E({flat:Boolean,...Me(),...ke(ge(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Ie(),...L(),...pe(),variant:{type:String,default:"default",validator:e=>en.includes(e)}},"VExpansionPanels"),Ve=_()({name:"VExpansionPanels",props:nn(),emits:{"update:modelValue":e=>!0},setup(e,a){let{slots:t}=a;const{next:n,prev:i}=je(e,h),{themeClasses:s}=Te(e),r=P(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return Ce({VExpansionPanel:{bgColor:c(e,"bgColor"),collapseIcon:c(e,"collapseIcon"),color:c(e,"color"),eager:c(e,"eager"),elevation:c(e,"elevation"),expandIcon:c(e,"expandIcon"),focusable:c(e,"focusable"),hideActions:c(e,"hideActions"),readonly:c(e,"readonly"),ripple:c(e,"ripple"),rounded:c(e,"rounded"),static:c(e,"static")}}),O(()=>o(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},s.value,r.value,e.class],style:e.style},{default:()=>{var f;return[(f=t.default)==null?void 0:f.call(t,{prev:i,next:n})]}})),{next:n,prev:i}}}),on=A({name:"FSAccordion",setup(){const{getChildren:e}=qe();return{getChildren:e}}});function tn(e,a,t,n,i,s){return p(),m(Ve,{variant:"accordion"},{default:l(()=>[(p(!0),we(Ee,null,_e(e.getChildren(),(r,f)=>(p(),m(Oe(r),{key:f}))),128))]),_:1})}const g=y(on,[["render",tn]]),an=A({name:"FSAccordionPanel",components:{FSRichTextField:fe,FSIcon:b,FSSpan:Se,FSText:x,FSCol:ve,FSRow:H},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:a}=We(),t=a(j.Background),n=a(j.Light),i=P(()=>({"--fs-accordion-panel-padding-title":M(e.paddingTitle),"--fs-accordion-panel-padding-content":M(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":t.base}));return{props:e,style:i}}});function ln(e,a,t,n,i,s){return p(),m(Ze,Be({class:"fs-accordion-panel",collapseIcon:e.props.collapseIcon,expandIcon:e.props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.props.actionPosition==="start"},e.$attrs),{default:l(()=>[o(N,null,{default:l(({expanded:r,collapseIcon:f,expandIcon:V})=>[o(H,{gap:"4px"},{default:l(()=>[e.props.actionPosition==="start"?(p(),m(ve,{key:0,width:"hug",align:"center-center"},{default:l(()=>[o(b,{size:"22.5px",icon:r?f:V},null,8,["icon"])]),_:2},1024)):G("",!0),U(e.$slots,"title",{},()=>[o(H,null,{default:l(()=>[e.props.prependIcon?(p(),m(b,{key:0},{default:l(()=>[d(S(e.props.prependIcon),1)]),_:1})):G("",!0),o(Se,{class:"fs-accordion-panel-title",lineClamp:e.props.lineClampTitle},{default:l(()=>[d(S(e.props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),o(R,null,{default:l(()=>[U(e.$slots,"content",{},()=>[e.props.variant==="standard"?(p(),m(x,{key:0,lineClamp:e.props.lineClampContent},{default:l(()=>[d(S(e.props.content),1)]),_:1},8,["lineClamp"])):e.props.variant==="rich-text"?(p(),m(fe,{key:1,variant:"readonly",modelValue:e.props.content},null,8,["modelValue"])):G("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const F=y(an,[["render",ln]]),rn=A({name:"AccordionSlotPanelOne",setup(){return{modelValue:B(null)}}});function sn(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,{expandIcon:"mdi-chevron-left",collapseIcon:"mdi-chevron-down"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.first-panel","First panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[1]||(a[1]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1}),o(F,{expandIcon:"mdi-chevron-right",collapseIcon:"mdi-chevron-down",actionPosition:"start"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.second-panel","Second panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[2]||(a[2]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1})]),_:1},8,["modelValue"])}const cn=y(rn,[["render",sn]]),dn=`<template>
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
`,pn=A({name:"AccordionSlotPanelTwo",setup(){return{modelValue:B(null)}}});function un(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,null,{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.second-panel","Second panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[1]||(a[1]=[d(" mdi-robot-angry-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.general-kenobi","General kenobi")),1)]),_:1}),o(Ye,{label:e.$tr("ui.examples.click-here-to-see-more","Click here to see more")},null,8,["label"])]),_:1})]),_:1},8,["modelValue"])}const mn=y(pn,[["render",un]]),fn=`<template>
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
`,Uo={title:"Shared/Components/Accordion",component:g,tags:["autodocs"],argTypes:{...Xe([Ve],g)}},T={render:e=>({components:{FSAccordion:g,FSAccordionPanel:F},setup(){return{args:e}},template:`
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
    `})},C={render:()=>q(cn),parameters:{controls:{disable:!0},docs:{source:{code:dn}}}},I={render:()=>q(mn),parameters:{controls:{disable:!0},docs:{source:{code:fn}}}},k={render:()=>q(Pn),parameters:{controls:{disable:!0},docs:{source:{code:xn}}}},w={render:()=>q(bn),parameters:{controls:{disable:!0},docs:{source:{code:Fn}}}},jo=["Default","SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var J,Q,W;T.parameters={...T.parameters,docs:{...(J=T.parameters)==null?void 0:J.docs,source:{originalSource:`{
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
}`,...(W=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:W.source}}};var X,Y,Z;C.parameters={...C.parameters,docs:{...(X=C.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelOneSource } } }
}`,...(Z=(Y=C.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ne,oe;I.parameters={...I.parameters,docs:{...(ee=I.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelTwoSource } } }
}`,...(oe=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var te,ae,le;k.parameters={...k.parameters,docs:{...(te=k.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelOneSource } } }
}`,...(le=(ae=k.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var re,ie,se;w.parameters={...w.parameters,docs:{...(re=w.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelTwoSource } } }
}`,...(se=(ie=w.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};export{T as Default,k as PropPanelOne,w as PropPanelTwo,C as SlotPanelOne,I as SlotPanelTwo,jo as __namedExportsOrder,Uo as default};
