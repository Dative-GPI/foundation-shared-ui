import{F as s}from"./FSProgressBar-B9c4prL_.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSText-ByvVNocT.js";import"./useColors-B7w7mNm3.js";import"./useSlots-q4jxVzfx.js";const h={title:"Shared/Components/ProgressBar",component:s,tags:["autodocs"],argTypes:{valueFormat:{control:"radio",options:["percentage","raw"]}}},e={args:{modelValue:.7,showValue:!0},render:r=>({components:{FSProgressBar:s},setup(){return{args:r}},template:`
      <FSProgressBar
        v-bind="args"
      />
    `})},a={args:{modelValue:-.6,min:-1,max:1,valueFormat:"raw",showValue:!0,labels:[{value:-1},{value:0},{value:1}]},render:r=>({components:{FSProgressBar:s},setup(){return{args:r}},template:`
      <FSProgressBar
        v-bind="args"
      />
    `})},n={args:{modelValue:5,min:-10,max:10,cursor:!0,showValue:!0,labels:[{value:-10},{value:0},{value:10}]},render:r=>({components:{FSProgressBar:s},setup(){return{args:r}},template:`
      <FSProgressBar
        v-bind="args"
      />
    `})},x=["Default","Interval","IntervalCursor"];var o,t,u;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    modelValue: 0.70,
    showValue: true,
  },
  render: (args) => ({
    components: { FSProgressBar },
    setup() {
      return { args };
    },
    template: \`
      <FSProgressBar
        v-bind="args"
      />
    \`
  }),
}`,...(u=(t=e.parameters)==null?void 0:t.docs)==null?void 0:u.source}}};var l,m,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    modelValue: -0.6,
    min: -1,
    max: 1,
    valueFormat: 'raw',
    showValue: true,
    labels: [{ value: -1 }, { value: 0 }, { value: 1 }],
  },
  render: (args) => ({
    components: { FSProgressBar },
    setup() {
      return { args };
    },
    template: \`
      <FSProgressBar
        v-bind="args"
      />
    \`
  }),
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var c,g,d;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    modelValue: 5,
    min: -10,
    max: 10,
    cursor: true,
    showValue: true,
    labels: [{ value: -10 }, { value: 0 }, { value: 10 }],
  },
  render: (args) => ({
    components: { FSProgressBar },
    setup() {
      return { args };
    },
    template: \`
      <FSProgressBar
        v-bind="args"
      />
    \`
  }),
}`,...(d=(g=n.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};export{e as Default,a as Interval,n as IntervalCursor,x as __namedExportsOrder,h as default};
