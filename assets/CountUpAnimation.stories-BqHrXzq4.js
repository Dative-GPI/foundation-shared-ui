import{r as o,R as M,Z as h,bj as B,Q as _,c as W,aa as I,C as R,a7 as k}from"./iframe-B8YepOro.js";import{F as x}from"./FSCol-BvyOe-yP.js";import{_ as z}from"./FSText-Cn0lP3yO.js";import{c as P}from"./vueWarnings-CnUfX3tZ.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";import"./useColors-B6TlYfGH.js";import"./useSlots-CRV3_pPB.js";const H="(prefers-reduced-motion: reduce)";function Y(){const r=o(!1);let e=null;const t=n=>{r.value=n.matches};return M(()=>{var n;e=((n=window.matchMedia)==null?void 0:n.call(window,H))||null,r.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",t)}),h(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",t)}),{prefersReducedMotion:r}}const $=r=>{let e=null;const t=o(!1),n=()=>{if(t.value)return;t.value=!0;const s=()=>{t.value&&(r(),e=requestAnimationFrame(s))};e=requestAnimationFrame(s)},i=()=>{t.value=!1,e!==null&&(cancelAnimationFrame(e),e=null)};return h(()=>{i()}),{start:n,stop:i,isActive:B(t)}};function j(r,e=.3){const t=o(null);let n=null;const i=a=>{s(),n=new IntersectionObserver(([l])=>{!!(l!=null&&l.isIntersecting)&&t.value&&t.value()},{threshold:e}),n.observe(a)},s=()=>{n==null||n.disconnect(),n=null};return _(r,a=>{a&&a.$el&&i(a.$el)},{immediate:!0}),h(s),{onVisible:t}}function U(r,e=o(800),t=o(2),n=o(!1),i=o(null),s=a=>1-Math.pow(1-a,3)){const{prefersReducedMotion:a}=Y(),{onVisible:l}=j(i),u=o(0),p=o(!1),S=o(0),c=o(0),b=o(0),N=W(()=>{const d=String(u.value);return t.value>0?d.padStart(t.value,"0"):d}),{start:D,stop:A}=$(()=>{const d=performance.now()-S.value,C=Math.min(1,d/e.value);if(C>=1){u.value=b.value,p.value=!1,A();return}const L=s(C);u.value=Math.round(c.value+(b.value-c.value)*L)}),y=()=>{if(a.value){u.value=r.value,p.value=!1;return}c.value=u.value,b.value=r.value,S.value=performance.now(),p.value=!0,D()};return _(r,()=>{y()},{immediate:!0}),l.value=()=>{n.value&&!p.value&&(u.value=c.value,y())},{displayText:N}}k();const{expect:F,spyOn:K}=__STORYBOOK_MODULE_TEST__,oe={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},Z=I({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(r){const{value:e,duration:t,pad:n,startOnVisible:i}=R(r),s=o(null),{displayText:a}=U(e,t,n,i,s);return{displayText:a,value:e,element:s}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:x}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:r=>({components:{CountUpDemo:Z,FSCol:x},setup(){return{args:r}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})};let f,g;const v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},beforeEach:()=>(f=P(),g=K(console,"log"),()=>{f.restore(),g.mockRestore()}),play:async()=>{await F(g).not.toHaveBeenCalled(),await F(f.messages()).toEqual([])},render:r=>({components:{FSCol:x,FSText:z},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(e){const{value:t,duration:n,pad:i,startOnVisible:s}=R(e),a=o(null),{displayText:l}=U(t,n,i,s,a);return{displayText:l,value:t,element:a}},template:`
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
    `})},se=["Default","StartOnVisible"];var O,T,w;m.parameters={...m.parameters,docs:{...(O=m.parameters)==null?void 0:O.docs,source:{originalSource:`{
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
}`,...(w=(T=m.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};var E,q,V;v.parameters={...v.parameters,docs:{...(E=v.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    value: 15,
    duration: 1200,
    pad: 2,
    startOnVisible: true,
  },
  beforeEach: () => {
    visibleWarnings = captureVueWarnings();
    visibleLog = spyOn(console, "log");
    return () => {
      visibleWarnings.restore();
      visibleLog.mockRestore();
    };
  },
  play: async () => {
    await expect(visibleLog).not.toHaveBeenCalled();
    await expect(visibleWarnings.messages()).toEqual([]);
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
}`,...(V=(q=v.parameters)==null?void 0:q.docs)==null?void 0:V.source}}};export{m as Default,v as StartOnVisible,se as __namedExportsOrder,oe as default};
