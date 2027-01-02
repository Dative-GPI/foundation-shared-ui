import{r as a,U as L,a0 as E,K as _,c as M,ai as B,D as U,s as k}from"./iframe-BZsqeLBb.js";import{F as g}from"./FSCol-8MuK0pJp.js";import{_ as z}from"./FSText-DdvOEDfn.js";import{u as A}from"./useAnimationFrame-C4W_dtFj.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BAeeQ7f6.js";import"./useBreakpoints-Bqv-NghI.js";import"./useColors-DeJ_VLVt.js";import"./useSlots-DHV7VP0K.js";import"./useTextFonts-BkQTNUH_.js";const I="(prefers-reduced-motion: reduce)";function P(){const n=a(!1);let e=null;const r=t=>{n.value=t.matches};return L(()=>{var t;e=((t=window.matchMedia)==null?void 0:t.call(window,I))||null,n.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",r)}),E(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",r)}),{prefersReducedMotion:n}}function H(n,e=.3){const r=a(null);let t=null;const i=o=>{s(),t=new IntersectionObserver(([u])=>{!!(u!=null&&u.isIntersecting)&&r.value&&r.value()},{threshold:e}),t.observe(o)},s=()=>{t==null||t.disconnect(),t=null};return _(n,o=>{o&&o.$el&&i(o.$el)},{immediate:!0}),E(s),{onVisible:r}}function V(n,e=a(800),r=a(2),t=a(!1),i=a(null),s=o=>1-Math.pow(1-o,3)){const{prefersReducedMotion:o}=P(),{onVisible:u}=H(i),l=a(0),p=a(!1),h=a(0),d=a(0),b=a(0),q=M(()=>{const c=String(l.value);return r.value>0?c.padStart(r.value,"0"):c}),{start:D,stop:N}=A(()=>{const c=performance.now()-h.value,S=Math.min(1,c/e.value);if(S>=1){l.value=b.value,p.value=!1,N();return}const R=s(S);l.value=Math.round(d.value+(b.value-d.value)*R)}),x=()=>{if(o.value){l.value=n.value,p.value=!1;return}d.value=l.value,b.value=n.value,h.value=performance.now(),p.value=!0,D()};return _(n,()=>{x()},{immediate:!0}),u.value=()=>{t.value&&!p.value&&(l.value=d.value,x())},{displayText:q}}k();const{expect:K,spyOn:Y}=__STORYBOOK_MODULE_TEST__,re={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},$=B({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(n){const{value:e,duration:r,pad:t,startOnVisible:i}=U(n),s=a(null),{displayText:o}=V(e,r,t,i,s);return{displayText:o,value:e,element:s}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:g}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:n=>({components:{CountUpDemo:$,FSCol:g},setup(){return{args:n}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})};let f;const v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},beforeEach:()=>(f=Y(console,"log"),()=>{f.mockRestore()}),play:async()=>{await K(f).not.toHaveBeenCalled()},render:()=>({components:{FSCol:g,FSText:z},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(n){const{value:e,duration:r,pad:t,startOnVisible:i}=U(n),s=a(null),{displayText:o}=V(e,r,t,i,s);return{displayText:o,value:e,element:s}},template:`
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
