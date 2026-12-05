import{p as w,aB as z,g as E,E as ce,a as O,b as o,w as de,b9 as ye,I as K,c as P,d as $e,aA as pe,Y as Te,aC as he,D as Ce,O as c,az as Ie,bl as ke,aa as A,af as y,ag as m,ai as l,am as p,ak as _e,F as we,au as Ee,M as Oe,m as Be,al as G,ar as U,an as d,ao as S,r as B,A as q}from"./iframe-BEjr9Jrn.js";import{u as qe}from"./useSlots-CjlgMs9k.js";import{d as De}from"./index-DjJH9mRB.js";import{m as Ge,u as Re}from"./lazy-BJ59rguB.js";import{b as ue}from"./color-DkzM4BZK.js";import{R as He}from"./index-CUDh5PNa.js";import{V as me}from"./VDefaultsProvider-CrejH4xE.js";import{V as Ne}from"./VIcon-C5DkFJ4b.js";import{u as ze,m as Le}from"./elevation-EwNqkIlJ.js";import{u as Ke,m as Ue,b as je,a as Me}from"./group-byemQkqw.js";import{u as Ye,m as Je}from"./rounded-kbkWuFJ2.js";import{F as fe}from"./FSRichTextField-By3iW46B.js";import{_ as b}from"./FSIcon-CsSYTmlT.js";import{_ as Se}from"./FSSpan-bth_NFrE.js";import{_ as x}from"./FSText-Dbmnhgod.js";import{F as ve}from"./FSCol-MXFGcN6y.js";import{_ as R}from"./FSRow-CidnvX9G.js";import{u as Qe,C as j}from"./useColors-DF2cp--9.js";import{s as M}from"./css-9XU4WNqn.js";import{b as We}from"./properties-Qw-O9fbT.js";import{_ as Xe}from"./FSButton-Et_c61wd.js";import"./preload-helper-Dp1pzeXC.js";import"./size-BgQefr7L.js";import"./FSAutocompleteField-CIToxo8f.js";import"./FSSearchField-D0cvsTY4.js";import"./FSTextField-DMUzqt8O.js";import"./FSBaseField-D1HAAoFt.js";import"./useBreakpoints-B1Speyhg.js";import"./useRules-ChP5bpfu.js";import"./attrs-MHE5gvkP.js";import"./VTextField-DfKRKLn0.js";import"./VField-gPc2gkku.js";import"./transition-D5tC_p1s.js";import"./VLabel-zgAdmLbW.js";import"./VInput-CUHRP9Kg.js";import"./density-B6Tx7dh6.js";import"./loader-rJH24BLz.js";import"./VProgressLinear-AdVgEZq7.js";import"./intersectionObserver-ChXYUXMg.js";import"./anchor-C-uNoFhf.js";import"./easing-DY7PVvcf.js";import"./forwardRefs-C-GTDzx5.js";import"./index-IKzGsZbb.js";import"./FSRouterLink-BHz7LGRE.js";import"./FSCard-BqR5Ikmn.js";import"./VProgressCircular-CjyVkpo2.js";import"./FSDialogMenu-ZRYAyBEz.js";import"./VDialog-Bdxnjaox.js";import"./VOverlay-Bt2V94JK.js";import"./router-PYtsBSFe.js";import"./scopeId-J_GceeaT.js";import"./dialog-transition-DXSdA-11.js";import"./FSSlideGroup-CtrjymAw.js";import"./FSButtonNextIcon-BSkvsezw.js";import"./VSlideGroup-CnRGMFk-.js";import"./VSlideGroupItem-CVzPEJqN.js";import"./FSToggleSet-C-N-2YUJ.js";import"./FSWrapGroup-D0DIrwAo.js";import"./FSCheckbox-1S03vbaH.js";import"./VCheckboxBtn-k4W9JFIp.js";import"./VSelectionControl-C1V2iIuP.js";import"./FSFadeOut-CK84LcnF.js";import"./FSLoader-DWQaxJ45.js";import"./FSRadio-CDVo0AKc.js";import"./VSelect-BsplnJyD.js";import"./VList-CUWKxkby.js";import"./border-C7iYXTwq.js";import"./variant-ttMihVZ3.js";import"./VImg-5iBLpJQd.js";import"./VMenu-DZTQPc5k.js";import"./filter-DSaED21p.js";import"./FSMenu-De6i55_Z.js";import"./FSTextArea-C_xBfLye.js";import"./FSMarkdown-BTnIdOzU.js";const T=Symbol.for("vuetify:v-expansion-panel"),Pe=w({...z(),...Ge()},"VExpansionPanelText"),H=E()({name:"VExpansionPanelText",props:Pe(),setup(e,a){let{slots:t}=a;const n=ce(T);if(!n)throw new Error("[Vuetify] v-expansion-panel-text needs to be placed inside v-expansion-panel");const{hasContent:i,onAfterLeave:s}=Re(e,n.isSelected);return O(()=>o(De,{onAfterLeave:s},{default:()=>{var r;return[de(o("div",{class:["v-expansion-panel-text",e.class],style:e.style},[t.default&&i.value&&o("div",{class:"v-expansion-panel-text__wrapper"},[(r=t.default)==null?void 0:r.call(t)])]),[[ye,n.isSelected.value]])]}})),{}}}),xe=w({color:String,expandIcon:{type:K,default:"$expand"},collapseIcon:{type:K,default:"$collapse"},hideActions:Boolean,focusable:Boolean,static:Boolean,ripple:{type:[Boolean,Object],default:!1},readonly:Boolean,...z()},"VExpansionPanelTitle"),N=E()({name:"VExpansionPanelTitle",directives:{Ripple:He},props:xe(),setup(e,a){let{slots:t}=a;const n=ce(T);if(!n)throw new Error("[Vuetify] v-expansion-panel-title needs to be placed inside v-expansion-panel");const{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"color"),r=P(()=>({collapseIcon:e.collapseIcon,disabled:n.disabled.value,expanded:n.isSelected.value,expandIcon:e.expandIcon,readonly:e.readonly})),f=P(()=>n.isSelected.value?e.collapseIcon:e.expandIcon);return O(()=>{var V;return de(o("button",{class:["v-expansion-panel-title",{"v-expansion-panel-title--active":n.isSelected.value,"v-expansion-panel-title--focusable":e.focusable,"v-expansion-panel-title--static":e.static},i.value,e.class],style:[s.value,e.style],type:"button",tabindex:n.disabled.value?-1:void 0,disabled:n.disabled.value,"aria-expanded":n.isSelected.value,onClick:e.readonly?void 0:n.toggle},[o("span",{class:"v-expansion-panel-title__overlay"},null),(V=t.default)==null?void 0:V.call(t,r.value),!e.hideActions&&o(me,{defaults:{VIcon:{icon:f.value}}},{default:()=>{var $;return[o("span",{class:"v-expansion-panel-title__icon"},[(($=t.actions)==null?void 0:$.call(t,r.value))??o(Ne,null,null)])]}})]),[[$e("ripple"),e.ripple]])}),{}}}),ge=w({title:String,text:String,bgColor:String,...Le(),...Ue(),...Je(),...pe(),...xe(),...Pe()},"VExpansionPanel"),Ze=E()({name:"VExpansionPanel",props:ge(),emits:{"group:selected":e=>!0},setup(e,a){let{slots:t}=a;const n=Ke(e,T),{backgroundColorClasses:i,backgroundColorStyles:s}=ue(e,"bgColor"),{elevationClasses:r}=ze(e),{roundedClasses:f}=Ye(e),V=P(()=>(n==null?void 0:n.disabled.value)||e.disabled),$=P(()=>n.group.items.value.reduce((v,u,D)=>(n.group.selected.value.includes(u.id)&&v.push(D),v),[])),be=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===1)}),Fe=P(()=>{const v=n.group.items.value.findIndex(u=>u.id===n.id);return!n.isSelected.value&&$.value.some(u=>u-v===-1)});return Te(T,n),O(()=>{const v=!!(t.text||e.text),u=!!(t.title||e.title),D=N.filterProps(e),Ae=H.filterProps(e);return o(e.tag,{class:["v-expansion-panel",{"v-expansion-panel--active":n.isSelected.value,"v-expansion-panel--before-active":be.value,"v-expansion-panel--after-active":Fe.value,"v-expansion-panel--disabled":V.value},f.value,i.value,e.class],style:[s.value,e.style]},{default:()=>[o("div",{class:["v-expansion-panel__shadow",...r.value]},null),o(me,{defaults:{VExpansionPanelTitle:{...D},VExpansionPanelText:{...Ae}}},{default:()=>{var L;return[u&&o(N,{key:"title"},{default:()=>[t.title?t.title():e.title]}),v&&o(H,{key:"text"},{default:()=>[t.text?t.text():e.text]}),(L=t.default)==null?void 0:L.call(t)]}})]})}),{groupItem:n}}}),en=["default","accordion","inset","popout"],nn=w({flat:Boolean,...Me(),...ke(ge(),["bgColor","collapseIcon","color","eager","elevation","expandIcon","focusable","hideActions","readonly","ripple","rounded","tile","static"]),...Ie(),...z(),...pe(),variant:{type:String,default:"default",validator:e=>en.includes(e)}},"VExpansionPanels"),Ve=E()({name:"VExpansionPanels",props:nn(),emits:{"update:modelValue":e=>!0},setup(e,a){let{slots:t}=a;const{next:n,prev:i}=je(e,T),{themeClasses:s}=he(e),r=P(()=>e.variant&&`v-expansion-panels--variant-${e.variant}`);return Ce({VExpansionPanel:{bgColor:c(e,"bgColor"),collapseIcon:c(e,"collapseIcon"),color:c(e,"color"),eager:c(e,"eager"),elevation:c(e,"elevation"),expandIcon:c(e,"expandIcon"),focusable:c(e,"focusable"),hideActions:c(e,"hideActions"),readonly:c(e,"readonly"),ripple:c(e,"ripple"),rounded:c(e,"rounded"),static:c(e,"static")}}),O(()=>o(e.tag,{class:["v-expansion-panels",{"v-expansion-panels--flat":e.flat,"v-expansion-panels--tile":e.tile},s.value,r.value,e.class],style:e.style},{default:()=>{var f;return[(f=t.default)==null?void 0:f.call(t,{prev:i,next:n})]}})),{next:n,prev:i}}}),on=A({name:"FSAccordion",setup(){const{getChildren:e}=qe();return{getChildren:e}}});function tn(e,a,t,n,i,s){return p(),m(Ve,{variant:"accordion"},{default:l(()=>[(p(!0),_e(we,null,Ee(e.getChildren(),(r,f)=>(p(),m(Oe(r),{key:f}))),128))]),_:1})}const g=y(on,[["render",tn]]),an=A({name:"FSAccordionPanel",components:{FSRichTextField:fe,FSIcon:b,FSSpan:Se,FSText:x,FSCol:ve,FSRow:R},props:{prependIcon:{type:String,required:!1,default:null},title:{type:String,required:!1,default:null},content:{type:String,required:!1,default:null},paddingTitle:{type:[String,Number],required:!1,default:"16px"},paddingContent:{type:[String,Number],required:!1,default:"16px"},lineClampTitle:{type:Number,required:!1,default:2},lineClampContent:{type:Number,required:!1,default:5},divider:{type:Boolean,required:!1,default:!0},expandIcon:{type:String,required:!1,default:""},collapseIcon:{type:String,required:!1,default:""},variant:{type:String,required:!1,default:"standard"},actionPosition:{type:String,default:"end"}},setup(e){const{getColors:a}=Qe(),t=a(j.Background),n=a(j.Light),i=P(()=>({"--fs-accordion-panel-padding-title":M(e.paddingTitle),"--fs-accordion-panel-padding-content":M(e.paddingContent),"--fs-accordion-panel-divider-size":e.divider?"1px":"0","--fs-accordion-panel-divider-color":n.dark,"--fs-accordion-panel-background-color":t.base}));return{props:e,style:i}}});function ln(e,a,t,n,i,s){return p(),m(Ze,Be({class:"fs-accordion-panel",collapseIcon:e.props.collapseIcon,expandIcon:e.props.expandIcon,disabled:!1,elevation:0,style:e.style,hideActions:e.props.actionPosition==="start"},e.$attrs),{default:l(()=>[o(N,null,{default:l(({expanded:r,collapseIcon:f,expandIcon:V})=>[o(R,{gap:"4px"},{default:l(()=>[e.props.actionPosition==="start"?(p(),m(ve,{key:0,width:"hug",align:"center-center"},{default:l(()=>[o(b,{size:"22.5px",icon:r?f:V},null,8,["icon"])]),_:2},1024)):G("",!0),U(e.$slots,"title",{},()=>[o(R,null,{default:l(()=>[e.props.prependIcon?(p(),m(b,{key:0},{default:l(()=>[d(S(e.props.prependIcon),1)]),_:1})):G("",!0),o(Se,{class:"fs-accordion-panel-title",lineClamp:e.props.lineClampTitle},{default:l(()=>[d(S(e.props.title),1)]),_:1},8,["lineClamp"])]),_:1})])]),_:2},1024)]),_:3}),o(H,null,{default:l(()=>[U(e.$slots,"content",{},()=>[e.props.variant==="standard"?(p(),m(x,{key:0,lineClamp:e.props.lineClampContent},{default:l(()=>[d(S(e.props.content),1)]),_:1},8,["lineClamp"])):e.props.variant==="rich-text"?(p(),m(fe,{key:1,variant:"readonly",modelValue:e.props.content},null,8,["modelValue"])):G("",!0)])]),_:3})]),_:3},16,["collapseIcon","expandIcon","style","hideActions"])}const F=y(an,[["render",ln]]),rn=A({name:"AccordionSlotPanelOne",setup(){return{modelValue:B(null)}}});function sn(e,a,t,n,i,s){return p(),m(g,{modelValue:e.modelValue,"onUpdate:modelValue":a[0]||(a[0]=r=>e.modelValue=r)},{default:l(()=>[o(F,{expandIcon:"mdi-chevron-left",collapseIcon:"mdi-chevron-down"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.first-panel","First panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[1]||(a[1]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1}),o(F,{expandIcon:"mdi-chevron-right",collapseIcon:"mdi-chevron-down",actionPosition:"start"},{title:l(()=>[o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.second-panel","Second panel")),1)]),_:1})]),content:l(()=>[o(b,null,{default:l(()=>[...a[2]||(a[2]=[d(" mdi-emoticon-cool-outline ",-1)])]),_:1}),o(x,null,{default:l(()=>[d(S(e.$tr("ui.examples.hello-there","Hello there")),1)]),_:1})]),_:1})]),_:1},8,["modelValue"])}const cn=y(rn,[["render",sn]]),dn=`<template>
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
`,Ko={title:"Shared/Components/Accordion",component:g,tags:["autodocs"],argTypes:{...We([Ve],g)}},h={render:e=>({components:{FSAccordion:g,FSAccordionPanel:F},setup(){return{args:e}},template:`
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
    `})},C={render:()=>q(cn),parameters:{controls:{disable:!0},docs:{source:{code:dn}}}},I={render:()=>q(mn),parameters:{controls:{disable:!0},docs:{source:{code:fn}}}},k={render:()=>q(Pn),parameters:{controls:{disable:!0},docs:{source:{code:xn}}}},_={render:()=>q(bn),parameters:{controls:{disable:!0},docs:{source:{code:Fn}}}},Uo=["Default","SlotPanelOne","SlotPanelTwo","PropPanelOne","PropPanelTwo"];var Y,J,Q;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(Q=(J=h.parameters)==null?void 0:J.docs)==null?void 0:Q.source}}};var W,X,Z;C.parameters={...C.parameters,docs:{...(W=C.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelOneSource } } }
}`,...(Z=(X=C.parameters)==null?void 0:X.docs)==null?void 0:Z.source}}};var ee,ne,oe;I.parameters={...I.parameters,docs:{...(ee=I.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => h(AccordionSlotPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionSlotPanelTwoSource } } }
}`,...(oe=(ne=I.parameters)==null?void 0:ne.docs)==null?void 0:oe.source}}};var te,ae,le;k.parameters={...k.parameters,docs:{...(te=k.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelOne),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelOneSource } } }
}`,...(le=(ae=k.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var re,ie,se;_.parameters={..._.parameters,docs:{...(re=_.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: () => h(AccordionPropPanelTwo),
  parameters: { controls: { disable: true }, docs: { source: { code: AccordionPropPanelTwoSource } } }
}`,...(se=(ie=_.parameters)==null?void 0:ie.docs)==null?void 0:se.source}}};export{h as Default,k as PropPanelOne,_ as PropPanelTwo,C as SlotPanelOne,I as SlotPanelTwo,Uo as __namedExportsOrder,Ko as default};
