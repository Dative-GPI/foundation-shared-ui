import{r as o,R,X as b,bl as M,Q as w,c as B,ad as I,C as V}from"./iframe-Bns9NQvz.js";import{F as g}from"./FSCol-BisTvxip.js";import{F as _}from"./FSText-BTB6CV5U.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./useColors-DMslDC7c.js";import"./useSlots-CBaAnHrY.js";const z="(prefers-reduced-motion: reduce)";function L(){const r=o(!1);let e=null;const t=n=>{r.value=n.matches};return R(()=>{var n;e=((n=window.matchMedia)==null?void 0:n.call(window,z))||null,r.value=(e==null?void 0:e.matches)||!1,e!=null&&e.addEventListener&&e.addEventListener("change",t)}),b(()=>{e!=null&&e.removeEventListener&&e.removeEventListener("change",t)}),{prefersReducedMotion:r}}const P=r=>{let e=null;const t=o(!1),n=()=>{if(t.value)return;t.value=!0;const s=()=>{t.value&&(r(),e=requestAnimationFrame(s))};e=requestAnimationFrame(s)},i=()=>{t.value=!1,e!==null&&(cancelAnimationFrame(e),e=null)};return b(()=>{i()}),{start:n,stop:i,isActive:M(t)}};function k(r,e=.3){const t=o(null);let n=null;const i=a=>{s(),n=new IntersectionObserver(([l])=>{!!(l!=null&&l.isIntersecting)&&t.value&&t.value()},{threshold:e}),n.observe(a)},s=()=>{n==null||n.disconnect(),n=null};return w(r,a=>{console.log("Target changed:",a),a&&a.$el&&i(a.$el)},{immediate:!0}),b(s),{onVisible:t}}function E(r,e=o(800),t=o(2),n=o(!1),i=o(null),s=a=>1-Math.pow(1-a,3)){const{prefersReducedMotion:a}=L(),{onVisible:l}=k(i),u=o(0),d=o(!1),h=o(0),p=o(0),f=o(0),N=B(()=>{const c=String(u.value);return t.value>0?c.padStart(t.value,"0"):c}),{start:U,stop:A}=P(()=>{const c=performance.now()-h.value,S=Math.min(1,c/e.value);if(S>=1){u.value=f.value,d.value=!1,A();return}const D=s(S);u.value=Math.round(p.value+(f.value-p.value)*D)}),x=()=>{if(a.value){u.value=r.value,d.value=!1;return}p.value=u.value,f.value=r.value,h.value=performance.now(),d.value=!0,U()};return w(r,()=>{x()},{immediate:!0}),l.value=()=>{n.value&&!d.value&&(u.value=p.value,x())},{displayText:N}}const Z={title:"Shared/Animations/useCountUp",tags:["autodocs"],argTypes:{value:{control:"number",description:"Target number to count up to"},duration:{control:"number",description:"Animation duration in milliseconds"},pad:{control:"number",description:"Number of digits to pad with zeros"},startOnVisible:{control:"boolean",description:"Start animation when element becomes visible"}}},$=I({name:"CountUpDemo",props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(r){const{value:e,duration:t,pad:n,startOnVisible:i}=V(r),s=o(null),{displayText:a}=E(e,t,n,i,s);return{displayText:a,value:e,element:s}},template:`
    <FSCol style="padding: 16px">
      <div style="margin-bottom: 8px; color: #666" ref="element">
        target: {{ value }}
      </div>
      <div style="font-variant-numeric: tabular-nums; font-size: 48px; font-weight: 700">
        {{ displayText }}
      </div>
    </FSCol>
  `,components:{FSCol:g}}),m={args:{value:1234,duration:800,pad:2,startOnVisible:!1},render:(r,{argTypes:e})=>({components:{CountUpDemo:$,FSCol:g},setup(){return{args:r}},template:`
      <FSCol>
        <CountUpDemo v-bind="args" />
      </FSCol>
    `})},v={args:{value:15,duration:1200,pad:2,startOnVisible:!0},render:r=>({components:{FSCol:g,FSText:_},props:{value:{type:Number,required:!0},duration:{type:Number,required:!0},pad:{type:Number,required:!0},startOnVisible:{type:Boolean,required:!0}},setup(e){const{value:t,duration:n,pad:i,startOnVisible:s}=V(e),a=o(null),{displayText:l}=E(t,n,i,s,a);return{displayText:l,value:t,element:a}},template:`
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
    `})},Q=["Default","StartOnVisible"];var y,C,F;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    value: 1234,
    duration: 800,
    pad: 2,
    startOnVisible: false,
  },
  render: (args, { argTypes }) => ({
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
}`,...(F=(C=m.parameters)==null?void 0:C.docs)==null?void 0:F.source}}};var T,O,q;v.parameters={...v.parameters,docs:{...(T=v.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    value: 15,
    duration: 1200,
    pad: 2,
    startOnVisible: true,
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
}`,...(q=(O=v.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};export{m as Default,v as StartOnVisible,Q as __namedExportsOrder,Z as default};
