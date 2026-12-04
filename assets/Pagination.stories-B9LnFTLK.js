import{a as r}from"./properties-Qw-O9fbT.js";import{F as t}from"./FSPagination-BF5nzocY.js";import{F as l}from"./FSButton-CtM9feb2.js";import{F as s}from"./FSText-DPNvdYH1.js";import"./iframe-DGrE3sco.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-Ccnaq1UN.js";import"./css-Bz4_iJT-.js";import"./useBreakpoints-ShZ6aliv.js";import"./useColors-aktergZq.js";import"./FSRouterLink-BA5iOh5w.js";import"./FSSpan-C9ZQ8dZv.js";import"./useSlots-C5a0tuM-.js";import"./FSIcon-CR-ALsl0.js";import"./VIcon-B6Rfdn3W.js";import"./color-DsfGJZ6Z.js";import"./size-DTposuRR.js";import"./FSCard-BNvHxZT9.js";import"./VProgressCircular-DMX7k46v.js";import"./intersectionObserver-R5_4huu0.js";import"./FSCol-B4lut_Yk.js";const C={title:"Shared/Components/Pagination",component:t,tags:["autodocs"],argTypes:{...r(t)}},e={args:{modelValue:4,pages:10,width:"100%"},render:i=>({components:{FSPagination:t,FSButton:l,FSText:s},setup(){return{args:i}},template:`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <div style="display: flex; width: 100%; flex-direction: column; gap: 8px; justify-content: center;">
          <FSPagination
            v-model="args.modelValue"
            v-bind="args"
          />
          <div style="display: flex; width: 100%; gap: 8px; justify-content: center;">
            <FSButton
              label="Previous"
              :disabled="args.modelValue === 0"
              @click="args.modelValue--"
            />
            <FSButton
              label="Next"
              :disabled="args.modelValue >= args.pages - 1"
              @click="args.modelValue++"
            />
          </div>
        </div>
      </div>
    `})},E=["Variations"];var a,n,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    modelValue: 4,
    pages: 10,
    width: "100%"
  },
  render: (args) => ({
    components: { FSPagination, FSButton, FSText },
    setup() {
      return { args };
    },
    template: \`
      <div style="display: flex; flex-direction: column; gap: 30px;">
        <div style="display: flex; width: 100%; flex-direction: column; gap: 8px; justify-content: center;">
          <FSPagination
            v-model="args.modelValue"
            v-bind="args"
          />
          <div style="display: flex; width: 100%; gap: 8px; justify-content: center;">
            <FSButton
              label="Previous"
              :disabled="args.modelValue === 0"
              @click="args.modelValue--"
            />
            <FSButton
              label="Next"
              :disabled="args.modelValue >= args.pages - 1"
              @click="args.modelValue++"
            />
          </div>
        </div>
      </div>
    \`,
  })
}`,...(o=(n=e.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{e as Variations,E as __namedExportsOrder,C as default};
