import{r as a,V as L,a2 as E,L as V,c as M,ap as B,D as _,s as k}from"./iframe-DE0PSNpF.js";import{F as g}from"./FSCol-SFln5q6S.js";import{_ as z}from"./FSText-BHJjQfdE.js";import{u as A}from"./useAnimationFrame-DLLA9Y5F.js";import"./preload-helper-Dp1pzeXC.js";import"./css-Vx_gdQ6_.js";import"./useBreakpoints-C6_F8sBy.js";import"./useColors-Fl1lmcuN.js";import"./useSlots-8z78zF_U.js";import"./useTextFonts-UiDDq2-4.js";const I="(prefers-reduced-motion: reduce)";function P(){const n=a(!1);let e=null;const r=t=>{n.value=t.matches};return L(()=>{var t;e=((t=window.matchMedia)==null?void 0:t.call(window,I))||null,n.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",r)}),E(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",r)}),{prefersReducedMotion:n}}function H(n,e=.3){const r=a(null);let t=null;const i=o=>{s(),t=new IntersectionObserver(([u])=>{!!(u!=null&&u.isIntersecting)&&r.value&&r.value()},{threshold:e}),t.observe(o)},s=()=>{t==null||t.disconnect(),t=null};return V(n,o=>{o&&o.$el&&i(o.$el)},{immediate:!0}),E(s),{onVisible:r}}function q(n,e=a(800),r=a(2),t=a(!1),i=a(null),s=o=>1-Math.pow(1-o,3)){const{prefersReducedMotion:o}=P(),{onVisible:u}=H(i),l=a(0),p=a(!1),h=a(0),d=a(0),b=a(0),U=M(()=>{const c=String(l.value);return r.value>0?c.padStart(r.value,"0"):c}),{start:D,stop:N}=A(()=>{const c=performance.now()-h.value,S=Math.min(1,c/e.value);if(S>=1){l.value=b.value,p.value=!1,N();return}const R=s(S);l.value=Math.round(d.value+(b.value-d.value)*R)}),x=()=>{if(o.value){l.value=n.value,p.value=!1;return}d.value=l.value,b.value=n.value,h.value=performance.now(),p.value=!0,D()};return V(n,()=>{x()},{immediate:!0}),u.value=()=>{t.value&&!p.value&&(l.value=d.value,x())},{displayText:U}}k();const{expect:Y,spyOn:$}=__STORYBOOK_MODULE_TEST__,re={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},K=B({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(n){const{value:e,duration:r,pad:t,startOnVisible:i}=_(n),s=a(null),{displayText:o}=q(e,r,t,i,s);return{displayText:o,value:e,element:s}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:g}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:n=>({components:{CountUpDemo:K,FSCol:g},setup(){return{args:n}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})};let f;const v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},beforeEach:()=>(f=$(console,"log"),()=>{f.mockRestore()}),play:async()=>{await Y(f).not.toHaveBeenCalled()},render:()=>({components:{FSCol:g,FSText:z},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(n){const{value:e,duration:r,pad:t,startOnVisible:i}=_(n),s=a(null),{displayText:o}=q(e,r,t,i,s);return{displayText:o,value:e,element:s}},template:`
      <FSCol style="padding: 16px">
        <div style="color: #666; margin-bottom: 16px">
          Scroll down to see the animation start when the number becomes visible
        </div>
        <div style="height: 80vh"></div>
        <FSText
          ref="element"
          font="text-h1"
          style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700; padding: 32px; background: #f5f5f5; border-radius: 8px; text-align: center"
        >
          {{ displayText }}
        </FSText>
        <div style="height: 40vh"></div>
      </FSCol>
    `})},oe=["Default","StartOnVisible"];var y,C,O;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    value: 1234,
    duration: 800,
    pad: 2,
    startOnVisible: false,
  },
  render: (args) => ({
    components: { CountUpDemo, FSCol },
    setup() {
      return { args };
    },
    template: \`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    \`,
  }),
}`,...(O=(C=m.parameters)==null?void 0:C.docs)==null?void 0:O.source}}};var F,T,w;v.parameters={...v.parameters,docs:{...(F=v.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    value: 15,
    duration: 1200,
    pad: 2,
    startOnVisible: true,
  },
  beforeEach: () => {
    visibleLog = spyOn(console, "log");
    return () => {
      visibleLog.mockRestore();
    };
  },
  play: async () => {
    await expect(visibleLog).not.toHaveBeenCalled();
  },
  render: () => ({
    components: { FSCol, FSText },
    props: {
      value: { 
        type: Number, 
        required: true 
      },
      duration: { 
        type: Number, 
        required: true 
      },
      pad: { 
        type: Number, 
        required: true 
      },
      startOnVisible: { 
        type: Boolean, 
        required: true 
      },
    },
    setup(props) {
      const { value, duration, pad, startOnVisible } = toRefs(props);
      const element = ref<ComponentPublicInstance | null>(null);

      const { displayText } = useCountUp(
        value,
        duration,
        pad,
        startOnVisible,
        element
      );

      return { displayText, value, element };
    },
    template: \`
      <FSCol style="padding: 16px">
        <div style="color: #666; margin-bottom: 16px">
          Scroll down to see the animation start when the number becomes visible
        </div>
        <div style="height: 80vh"></div>
        <FSText
          ref="element"
          font="text-h1"
          style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700; padding: 32px; background: #f5f5f5; border-radius: 8px; text-align: center"
        >
          {{ displayText }}
        </FSText>
        <div style="height: 40vh"></div>
      </FSCol>
    \`,
  }),
}`,...(w=(T=v.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};export{m as Default,v as StartOnVisible,oe as __namedExportsOrder,re as default};
