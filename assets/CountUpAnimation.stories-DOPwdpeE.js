import{r as a,R as A,Z as g,bl as L,Q as q,c as M,ag as B,C as _,a9 as I}from"./iframe-ChWg1bO0.js";import{F as h}from"./FSCol-COe1NFk4.js";import{_ as k}from"./FSText-jFLrOBk9.js";import"./preload-helper-Dp1pzeXC.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./useColors-is7B3m9j.js";import"./useSlots-DBH3ABeW.js";const z="(prefers-reduced-motion: reduce)";function P(){const r=a(!1);let e=null;const t=n=>{r.value=n.matches};return A(()=>{var n;e=((n=window.matchMedia)==null?void 0:n.call(window,z))||null,r.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",t)}),g(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",t)}),{prefersReducedMotion:r}}const H=r=>{let e=null;const t=a(!1),n=()=>{if(t.value)return;t.value=!0;const s=()=>{t.value&&(r(),e=requestAnimationFrame(s))};e=requestAnimationFrame(s)},i=()=>{t.value=!1,e!==null&&(cancelAnimationFrame(e),e=null)};return g(()=>{i()}),{start:n,stop:i,isActive:L(t)}};function Y(r,e=.3){const t=a(null);let n=null;const i=o=>{s(),n=new IntersectionObserver(([l])=>{!!(l!=null&&l.isIntersecting)&&t.value&&t.value()},{threshold:e}),n.observe(o)},s=()=>{n==null||n.disconnect(),n=null};return q(r,o=>{o&&o.$el&&i(o.$el)},{immediate:!0}),g(s),{onVisible:t}}function V(r,e=a(800),t=a(2),n=a(!1),i=a(null),s=o=>1-Math.pow(1-o,3)){const{prefersReducedMotion:o}=P(),{onVisible:l}=Y(i),u=a(0),p=a(!1),x=a(0),c=a(0),f=a(0),R=M(()=>{const d=String(u.value);return t.value>0?d.padStart(t.value,"0"):d}),{start:U,stop:N}=H(()=>{const d=performance.now()-x.value,y=Math.min(1,d/e.value);if(y>=1){u.value=f.value,p.value=!1,N();return}const D=s(y);u.value=Math.round(c.value+(f.value-c.value)*D)}),S=()=>{if(o.value){u.value=r.value,p.value=!1;return}c.value=u.value,f.value=r.value,x.value=performance.now(),p.value=!0,U()};return q(r,()=>{S()},{immediate:!0}),l.value=()=>{n.value&&!p.value&&(u.value=c.value,S())},{displayText:R}}I();const{expect:$,spyOn:K}=__STORYBOOK_MODULE_TEST__,ne={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},Z=B({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(r){const{value:e,duration:t,pad:n,startOnVisible:i}=_(r),s=a(null),{displayText:o}=V(e,t,n,i,s);return{displayText:o,value:e,element:s}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:h}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:r=>({components:{CountUpDemo:Z,FSCol:h},setup(){return{args:r}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})};let b;const v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},beforeEach:()=>(b=K(console,"log"),()=>{b.mockRestore()}),play:async()=>{await $(b).not.toHaveBeenCalled()},render:r=>({components:{FSCol:h,FSText:k},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(e){const{value:t,duration:n,pad:i,startOnVisible:s}=_(e),o=a(null),{displayText:l}=V(t,n,i,s,o);return{displayText:l,value:t,element:o}},template:`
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
    `})},re=["Default","StartOnVisible"];var C,F,O;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(O=(F=m.parameters)==null?void 0:F.docs)==null?void 0:O.source}}};var T,w,E;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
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
  render: (args) => ({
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
}`,...(E=(w=v.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};export{m as Default,v as StartOnVisible,re as __namedExportsOrder,ne as default};
