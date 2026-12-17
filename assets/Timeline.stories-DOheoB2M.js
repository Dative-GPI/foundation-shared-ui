import{g as y,R as n,a as g,b as t,p as h,I as H,aI as _,bb as U,a4 as Y,r as M,K as Q,aH as N,ba as W,Y as S,aJ as X,a7 as Z,E as ee,c as V,aG as ie,by as te,ag as D,al as I,am as $,ao as c,ay as j,az as A,as as F,ax as T,at as z,au as p,B as ne}from"./iframe-CHdT1Dsh.js";import{a as le,b as oe}from"./properties-BMq2UD_t.js";import{u as se,m as ae}from"./density-nJawhpsL.js";import{b as P}from"./color-DRFkTEW5.js";import{u as re,m as L}from"./elevation-CjaLGctB.js";import{u as de,m as q}from"./rounded-CgkkBhiK.js";import{u as me,m as G}from"./size-BDsGud4c.js";import{V as ce}from"./VIcon-B6j4Vz2Z.js";import{V as ue}from"./VDefaultsProvider-Ddjv852W.js";import"./preload-helper-Dp1pzeXC.js";const ve=h({dotColor:String,fillDot:Boolean,hideDot:Boolean,icon:H,iconColor:String,lineColor:String,..._(),...q(),...G(),...L()},"VTimelineDivider"),fe=y()({name:"VTimelineDivider",props:ve(),setup(e,r){let{slots:i}=r;const{sizeClasses:d,sizeStyles:o}=me(e,"v-timeline-divider__dot"),{backgroundColorStyles:s,backgroundColorClasses:a}=P(n(e,"dotColor")),{roundedClasses:l}=de(e,"v-timeline-divider__dot"),{elevationClasses:m}=re(e),{backgroundColorClasses:b,backgroundColorStyles:k}=P(n(e,"lineColor"));return g(()=>t("div",{class:["v-timeline-divider",{"v-timeline-divider--fill-dot":e.fillDot},e.class],style:e.style},[t("div",{class:["v-timeline-divider__before",b.value],style:k.value},null),!e.hideDot&&t("div",{key:"dot",class:["v-timeline-divider__dot",m.value,l.value,d.value],style:o.value},[t("div",{class:["v-timeline-divider__inner-dot",a.value,l.value],style:s.value},[i.default?t(ue,{key:"icon-defaults",disabled:!e.icon,defaults:{VIcon:{color:e.iconColor,icon:e.icon,size:e.size}}},i.default):t(ce,{key:"icon",color:e.iconColor,icon:e.icon,size:e.size},null)])]),t("div",{class:["v-timeline-divider__after",b.value],style:k.value},null)])),{}}}),J=h({density:String,dotColor:String,fillDot:Boolean,hideDot:Boolean,hideOpposite:{type:Boolean,default:void 0},icon:H,iconColor:String,lineInset:[Number,String],..._(),...W(),...L(),...q(),...G(),...N()},"VTimelineItem"),Se=y()({name:"VTimelineItem",props:J(),setup(e,r){let{slots:i}=r;const{dimensionStyles:d}=U(e),o=Y(0),s=M();return Q(s,a=>{var l;a&&(o.value=((l=a.$el.querySelector(".v-timeline-divider__dot"))==null?void 0:l.getBoundingClientRect().width)??0)},{flush:"post"}),g(()=>{var a,l;return t("div",{class:["v-timeline-item",{"v-timeline-item--fill-dot":e.fillDot},e.class],style:[{"--v-timeline-dot-size":S(o.value),"--v-timeline-line-inset":e.lineInset?`calc(var(--v-timeline-dot-size) / 2 + ${S(e.lineInset)})`:S(0)},e.style]},[t("div",{class:"v-timeline-item__body",style:d.value},[(a=i.default)==null?void 0:a.call(i)]),t(fe,{ref:s,hideDot:e.hideDot,icon:e.icon,iconColor:e.iconColor,size:e.size,elevation:e.elevation,dotColor:e.dotColor,fillDot:e.fillDot,rounded:e.rounded},{default:i.icon}),e.density!=="compact"&&t("div",{class:"v-timeline-item__opposite"},[!e.hideOpposite&&((l=i.opposite)==null?void 0:l.call(i))])])}),{}}}),Te=h({align:{type:String,default:"center",validator:e=>["center","start"].includes(e)},direction:{type:String,default:"vertical",validator:e=>["vertical","horizontal"].includes(e)},justify:{type:String,default:"auto",validator:e=>["auto","center"].includes(e)},side:{type:String,validator:e=>e==null||["start","end"].includes(e)},lineThickness:{type:[String,Number],default:2},lineColor:String,truncateLine:{type:String,validator:e=>["start","end","both"].includes(e)},...te(J({lineInset:0}),["dotColor","fillDot","hideOpposite","iconColor","lineInset","size"]),..._(),...ae(),...N(),...ie()},"VTimeline"),K=y()({name:"VTimeline",props:Te(),setup(e,r){let{slots:i}=r;const{themeClasses:d}=X(e),{densityClasses:o}=se(e),{rtlClasses:s}=Z();ee({VTimelineDivider:{lineColor:n(e,"lineColor")},VTimelineItem:{density:n(e,"density"),dotColor:n(e,"dotColor"),fillDot:n(e,"fillDot"),hideOpposite:n(e,"hideOpposite"),iconColor:n(e,"iconColor"),lineColor:n(e,"lineColor"),lineInset:n(e,"lineInset"),size:n(e,"size")}});const a=V(()=>{const m=e.side?e.side:e.density!=="default"?"end":null;return m&&`v-timeline--side-${m}`}),l=V(()=>{const m=["v-timeline--truncate-line-start","v-timeline--truncate-line-end"];switch(e.truncateLine){case"both":return m;case"start":return m[0];case"end":return m[1];default:return null}});return g(()=>t(e.tag,{class:["v-timeline",`v-timeline--${e.direction}`,`v-timeline--align-${e.align}`,`v-timeline--justify-${e.justify}`,l.value,{"v-timeline--inset-line":!!e.lineInset},d.value,o.value,a.value,s.value,e.class],style:[{"--v-timeline-line-thickness":S(e.lineThickness)},e.style]},i)),{}}}),Ce=D({name:"FSTimeline",inheritAttrs:!1});function ye(e,r,i,d,o,s){return F(),$(K,j(A(e.$attrs)),{default:c(()=>[T(e.$slots,"default")]),_:3},16)}const u=I(Ce,[["render",ye]]),ge=D({name:"FSTimelineItem",inheritAttrs:!1});function he(e,r,i,d,o,s){return F(),$(Se,j(A(e.$attrs)),{opposite:c(()=>[T(e.$slots,"opposite")]),icon:c(()=>[T(e.$slots,"icon")]),default:c(()=>[T(e.$slots,"default")]),_:3},16)}const C=I(ge,[["render",he]]),_e=D({name:"TimelineDefault"});function De(e,r,i,d,o,s){return F(),$(u,null,{default:c(()=>[t(C,null,{default:c(()=>[z(p(e.$tr("ui.examples.hello-world","Hello world")),1)]),_:1}),t(C,null,{default:c(()=>[z(p(e.$tr("ui.examples.hello-world-2","Hello world 2")),1)]),_:1})]),_:1})}const Ie=I(_e,[["render",De]]),$e=`<template>
  <FSTimeline>
    <FSTimelineItem>
      {{ $tr("ui.examples.hello-world", "Hello world") }}
    </FSTimelineItem>
    <FSTimelineItem>
      {{ $tr("ui.examples.hello-world-2", "Hello world 2") }}
    </FSTimelineItem>
  </FSTimeline>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "TimelineDefault"
});
<\/script>
`,xe={title:"Shared/Components/Timeline",component:u,subcomponents:{FSTimelineItem:C},tags:["autodocs"],argTypes:{...oe([K],u),...le(u)}},v={render:e=>({components:{FSTimeline:u,FSTimelineItem:C},setup(){return{args:e}},template:`
      <FSTimeline
        v-bind="args"
      >
        <FSTimelineItem>
          First event
        </FSTimelineItem>
        <FSTimelineItem>
          Second event
        </FSTimelineItem>
      </FSTimeline>
    `})},f={render:()=>ne(Ie),parameters:{controls:{disable:!0},docs:{source:{code:$e}}}},Oe=["Playground","Default"];var w,B,R;v.parameters={...v.parameters,docs:{...(w=v.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSTimeline, FSTimelineItem },
    setup() {
      return { args };
    },
    template: \`
      <FSTimeline
        v-bind="args"
      >
        <FSTimelineItem>
          First event
        </FSTimelineItem>
        <FSTimelineItem>
          Second event
        </FSTimelineItem>
      </FSTimeline>
    \`
  })
}`,...(R=(B=v.parameters)==null?void 0:B.docs)==null?void 0:R.source}}};var x,O,E;f.parameters={...f.parameters,docs:{...(x=f.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => h(TimelineDefault),
  parameters: { controls: { disable: true }, docs: { source: { code: TimelineDefaultSource } } }
}`,...(E=(O=f.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};export{f as Default,v as Playground,Oe as __namedExportsOrder,xe as default};
