import{_ as s}from"./FSProgressBar-Bd58NkFL.js";import"./iframe-De564Lvy.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSText-CNxgkCgG.js";import"./useColors-BWhAc6hj.js";import"./useSlots-BcFBxyLv.js";const h={title:"Shared/Components/ProgressBar",component:s,tags:["autodocs"],argTypes:{valueFormat:{control:"radio",options:["percentage","raw"]}}},e={args:{modelValue:.7,showValue:!0},render:r=>({components:{FSProgressBar:s},setup(){return{args:r}},template:`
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
}`,...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var g,c,d;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(d=(c=n.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};export{e as Default,a as Interval,n as IntervalCursor,x as __namedExportsOrder,h as default};
