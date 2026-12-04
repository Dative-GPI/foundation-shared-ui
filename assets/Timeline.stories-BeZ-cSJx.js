import{a as q,b as Q}from"./properties-Qw-O9fbT.js";import{g as S,O as n,a as y,b as t,p as T,I as V,aC as g,b7 as U,a1 as x,r as G,Q as J,aB as F,b6 as K,V as u,aD as M,a5 as W,D as X,c as D,aA as Y,bw as Z,aa as z,ag as P,ah as B,aj as v,au as w,av as R,ao as O,at as f}from"./iframe-BaLUPea1.js";import{u as p,m as ee}from"./density-BO_3Fu6Z.js";import{b as I}from"./color-Dswuju6C.js";import{u as ie,m as j}from"./elevation-C_ATaTfY.js";import{u as te,m as A}from"./rounded-BmqS52hG.js";import{u as ne,m as E}from"./size-xPJcOEsw.js";import{V as le}from"./VIcon-Cf7iXit6.js";import{V as oe}from"./VDefaultsProvider-hogOzKZg.js";import"./preload-helper-Dp1pzeXC.js";const se=T({dotColor:String,fillDot:Boolean,hideDot:Boolean,icon:V,iconColor:String,lineColor:String,...g(),...A(),...E(),...j()},"VTimelineDivider"),ae=S()({name:"VTimelineDivider",props:se(),setup(e,d){let{slots:i}=d;const{sizeClasses:m,sizeStyles:s}=ne(e,"v-timeline-divider__dot"),{backgroundColorStyles:a,backgroundColorClasses:o}=I(n(e,"dotColor")),{roundedClasses:l}=te(e,"v-timeline-divider__dot"),{elevationClasses:r}=ie(e),{backgroundColorClasses:h,backgroundColorStyles:_}=I(n(e,"lineColor"));return y(()=>t("div",{class:["v-timeline-divider",{"v-timeline-divider--fill-dot":e.fillDot},e.class],style:e.style},[t("div",{class:["v-timeline-divider__before",h.value],style:_.value},null),!e.hideDot&&t("div",{key:"dot",class:["v-timeline-divider__dot",r.value,l.value,m.value],style:s.value},[t("div",{class:["v-timeline-divider__inner-dot",o.value,l.value],style:a.value},[i.default?t(oe,{key:"icon-defaults",disabled:!e.icon,defaults:{VIcon:{color:e.iconColor,icon:e.icon,size:e.size}}},i.default):t(le,{key:"icon",color:e.iconColor,icon:e.icon,size:e.size},null)])]),t("div",{class:["v-timeline-divider__after",h.value],style:_.value},null)])),{}}}),H=T({density:String,dotColor:String,fillDot:Boolean,hideDot:Boolean,hideOpposite:{type:Boolean,default:void 0},icon:V,iconColor:String,lineInset:[Number,String],...g(),...K(),...j(),...A(),...E(),...F()},"VTimelineItem"),re=S()({name:"VTimelineItem",props:H(),setup(e,d){let{slots:i}=d;const{dimensionStyles:m}=U(e),s=x(0),a=G();return J(a,o=>{var l;o&&(s.value=((l=o.$el.querySelector(".v-timeline-divider__dot"))==null?void 0:l.getBoundingClientRect().width)??0)},{flush:"post"}),y(()=>{var o,l;return t("div",{class:["v-timeline-item",{"v-timeline-item--fill-dot":e.fillDot},e.class],style:[{"--v-timeline-dot-size":u(s.value),"--v-timeline-line-inset":e.lineInset?`calc(var(--v-timeline-dot-size) / 2 + ${u(e.lineInset)})`:u(0)},e.style]},[t("div",{class:"v-timeline-item__body",style:m.value},[(o=i.default)==null?void 0:o.call(i)]),t(ae,{ref:a,hideDot:e.hideDot,icon:e.icon,iconColor:e.iconColor,size:e.size,elevation:e.elevation,dotColor:e.dotColor,fillDot:e.fillDot,rounded:e.rounded},{default:i.icon}),e.density!=="compact"&&t("div",{class:"v-timeline-item__opposite"},[!e.hideOpposite&&((l=i.opposite)==null?void 0:l.call(i))])])}),{}}}),de=T({align:{type:String,default:"center",validator:e=>["center","start"].includes(e)},direction:{type:String,default:"vertical",validator:e=>["vertical","horizontal"].includes(e)},justify:{type:String,default:"auto",validator:e=>["auto","center"].includes(e)},side:{type:String,validator:e=>e==null||["start","end"].includes(e)},lineThickness:{type:[String,Number],default:2},lineColor:String,truncateLine:{type:String,validator:e=>["start","end","both"].includes(e)},...Z(H({lineInset:0}),["dotColor","fillDot","hideOpposite","iconColor","lineInset","size"]),...g(),...ee(),...F(),...Y()},"VTimeline"),N=S()({name:"VTimeline",props:de(),setup(e,d){let{slots:i}=d;const{themeClasses:m}=M(e),{densityClasses:s}=p(e),{rtlClasses:a}=W();X({VTimelineDivider:{lineColor:n(e,"lineColor")},VTimelineItem:{density:n(e,"density"),dotColor:n(e,"dotColor"),fillDot:n(e,"fillDot"),hideOpposite:n(e,"hideOpposite"),iconColor:n(e,"iconColor"),lineColor:n(e,"lineColor"),lineInset:n(e,"lineInset"),size:n(e,"size")}});const o=D(()=>{const r=e.side?e.side:e.density!=="default"?"end":null;return r&&`v-timeline--side-${r}`}),l=D(()=>{const r=["v-timeline--truncate-line-start","v-timeline--truncate-line-end"];switch(e.truncateLine){case"both":return r;case"start":return r[0];case"end":return r[1];default:return null}});return y(()=>t(e.tag,{class:["v-timeline",`v-timeline--${e.direction}`,`v-timeline--align-${e.align}`,`v-timeline--justify-${e.justify}`,l.value,{"v-timeline--inset-line":!!e.lineInset},m.value,s.value,o.value,a.value,e.class],style:[{"--v-timeline-line-thickness":u(e.lineThickness)},e.style]},i)),{}}}),me=z({name:"FSTimeline",inheritAttrs:!1});function ce(e,d,i,m,s,a){return O(),B(N,w(R(e.$attrs)),{default:v(()=>[f(e.$slots,"default")]),_:3},16)}const C=P(me,[["render",ce]]),ue=z({name:"FSTimelineItem",inheritAttrs:!1});function ve(e,d,i,m,s,a){return O(),B(re,w(R(e.$attrs)),{opposite:v(()=>[f(e.$slots,"opposite")]),icon:v(()=>[f(e.$slots,"icon")]),default:v(()=>[f(e.$slots,"default")]),_:3},16)}const L=P(ue,[["render",ve]]),ke={title:"Shared/Components/Timeline",component:C,subcomponents:{FSTimelineItem:L},tags:["autodocs"],argTypes:{...Q([N],C),...q(C)}},c={render:e=>({components:{FSTimeline:C,FSTimelineItem:L},setup(){return{args:e}},template:`
      <FSTimeline 
        v-bind="args"
      >
          <FSTimelineItem>
            Hello world
          </FSTimelineItem>

          <FSTimelineItem>
            Hello world 2
          </FSTimelineItem>
      </FSTimeline>`}),args:{}},$e=["Default"];var k,$,b;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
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
            Hello world
          </FSTimelineItem>

          <FSTimelineItem>
            Hello world 2
          </FSTimelineItem>
      </FSTimeline>\`,
  }),
  args: {
  },
}`,...(b=($=c.parameters)==null?void 0:$.docs)==null?void 0:b.source}}};export{c as Default,$e as __namedExportsOrder,ke as default};
