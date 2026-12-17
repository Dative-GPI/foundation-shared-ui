import{r as o,U as A,a0 as g,bp as L,K as q,c as M,ag as B,D as _,s as I}from"./iframe-B4pK-IKK.js";import{F as h}from"./FSCol-BoTXoxNu.js";import{_ as k}from"./FSText-BKQzWpfn.js";import"./preload-helper-Dp1pzeXC.js";import"./css-DJb9Hz50.js";import"./useBreakpoints-CU-rq_Bp.js";import"./useColors-mqfpXsmO.js";import"./useSlots-_vXim9Ks.js";import"./useTextFonts-yUQu_fel.js";const z="(prefers-reduced-motion: reduce)";function P(){const r=o(!1);let e=null;const t=n=>{r.value=n.matches};return A(()=>{var n;e=((n=window.matchMedia)==null?void 0:n.call(window,z))||null,r.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",t)}),g(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",t)}),{prefersReducedMotion:r}}const H=r=>{let e=null;const t=o(!1),n=()=>{if(t.value)return;t.value=!0;const a=()=>{t.value&&(r(),e=requestAnimationFrame(a))};e=requestAnimationFrame(a)},i=()=>{t.value=!1,e!==null&&(cancelAnimationFrame(e),e=null)};return g(()=>{i()}),{start:n,stop:i,isActive:L(t)}};function K(r,e=.3){const t=o(null);let n=null;const i=s=>{a(),n=new IntersectionObserver(([u])=>{!!(u!=null&&u.isIntersecting)&&t.value&&t.value()},{threshold:e}),n.observe(s)},a=()=>{n==null||n.disconnect(),n=null};return q(r,s=>{s&&s.$el&&i(s.$el)},{immediate:!0}),g(a),{onVisible:t}}function U(r,e=o(800),t=o(2),n=o(!1),i=o(null),a=s=>1-Math.pow(1-s,3)){const{prefersReducedMotion:s}=P(),{onVisible:u}=K(i),l=o(0),p=o(!1),x=o(0),c=o(0),f=o(0),V=M(()=>{const d=String(l.value);return t.value>0?d.padStart(t.value,"0"):d}),{start:D,stop:N}=H(()=>{const d=performance.now()-x.value,y=Math.min(1,d/e.value);if(y>=1){l.value=f.value,p.value=!1,N();return}const R=a(y);l.value=Math.round(c.value+(f.value-c.value)*R)}),S=()=>{if(s.value){l.value=r.value,p.value=!1;return}c.value=l.value,f.value=r.value,x.value=performance.now(),p.value=!0,D()};return q(r,()=>{S()},{immediate:!0}),u.value=()=>{n.value&&!p.value&&(l.value=c.value,S())},{displayText:V}}I();const{expect:Y,spyOn:$}=__STORYBOOK_MODULE_TEST__,re={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},j=B({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(r){const{value:e,duration:t,pad:n,startOnVisible:i}=_(r),a=o(null),{displayText:s}=U(e,t,n,i,a);return{displayText:s,value:e,element:a}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:h}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:r=>({components:{CountUpDemo:j,FSCol:h},setup(){return{args:r}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})};let b;const v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},beforeEach:()=>(b=$(console,"log"),()=>{b.mockRestore()}),play:async()=>{await Y(b).not.toHaveBeenCalled()},render:()=>({components:{FSCol:h,FSText:k},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(r){const{value:e,duration:t,pad:n,startOnVisible:i}=_(r),a=o(null),{displayText:s}=U(e,t,n,i,a);return{displayText:s,value:e,element:a}},template:`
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
    `})},oe=["Default","StartOnVisible"];var C,F,O;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(E=(w=v.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};export{m as Default,v as StartOnVisible,oe as __namedExportsOrder,re as default};
