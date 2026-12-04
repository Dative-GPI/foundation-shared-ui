import{F as a,C as r}from"./FSCard-CKKbtyWX.js";import{F as u}from"./FSIcon-BJ6xlTRl.js";import{a as v}from"./properties-Qw-O9fbT.js";import{_ as d}from"./FSSpan-CZVQP_Q4.js";import{C as i}from"./useColors-B7w7mNm3.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useBreakpoints-jluQhiiN.js";import"./FSRouterLink-C1FAT5Cs.js";import"./VProgressCircular-DwdRW7VI.js";import"./color-tFOZ4N26.js";import"./intersectionObserver-3urkT1sl.js";import"./size-7DzDip6s.js";import"./VIcon-CP--Ny1S.js";import"./useSlots-q4jxVzfx.js";const R={title:"Shared/Components/Card",component:a,tags:["autodocs"],argTypes:{variant:{control:{type:"select"},options:[r.Standard,r.Background,r.Gradient,r.Full],description:"Mode of the agenda view"},clickable:{control:{type:"boolean"}},...v(a)}},t={render:n=>({components:{FSCard:a,FSSpan:d},setup(){return{args:n}},template:`
    <FSCard
      v-bind="args"
    >
      <FSSpan>I am a card content</FSSpan>
    </FSCard>`}),args:{padding:"16px",clickable:!1}},e={render:n=>({components:{FSCard:a,FSSpan:d},setup(){return{args:n,ColorEnum:i}},inheritAttrs:!1,template:`
    <div
        style="display: flex; flex-direction: row; gap: 16px;"
    >
        <FSCard
        v-bind="args"
        variant="background"
        >
        <FSSpan>Variant : background</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        variant="standard"
        >
        <FSSpan>Variant : standard</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        variant="full"
        >
        <FSSpan>Variant : full</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        :color="[ColorEnum.Primary, ColorEnum.Error]"
        variant="gradient"
        >
        <FSSpan>Variant : gradient</FSSpan>
        </FSCard>
    </div>
    `}),args:{padding:"16px",color:i.Primary}},o={render:n=>({components:{FSCard:a,FSSpan:d,FSIcon:u},setup(){return{args:n,ColorEnum:i}},inheritAttrs:!1,template:`
    <div
        style="display: flex; flex-direction: row; gap: 16px;"
    >
        <FSCard
            v-bind="args"
            href="https://dative-gpi.com"
        >
          <FSSpan>
            Href
          </FSSpan>
        </FSCard>
        <FSCard
            v-bind="args"
            :to="{ name: 'About' }"
        >
          <FSSpan>
            Router Link
          </FSSpan>
        </FSCard>
       <FSCard
            v-bind="args" 
            @click="() => console.log('Card clicked')"
        >
            <template #default="{ contentVariant }">
                <FSIcon
                    icon="mdi-check"
                    :variant="contentVariant"
                    color="error"
                    size="16"
                />
                <FSSpan>
                  Clickable event
                </FSSpan>
            </template>
        </FSCard>
        <FSCard
          :clickable="true"
          type="submit"
          v-bind="args"
        >
            <FSIcon
                icon="mdi-check"
                size="16"
            />
            <FSSpan>
              Clickable submit
            </FSSpan>
        </FSCard>
    </div>
    `}),args:{padding:"16px",color:i.Primary,variant:"standard"}},B=["Default","Variants","Clickables"];var S,p,s;t.parameters={...t.parameters,docs:{...(S=t.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args };
    },
    template: \`
    <FSCard
      v-bind="args"
    >
      <FSSpan>I am a card content</FSSpan>
    </FSCard>\`
  }),
  args: {
    padding: '16px',
    clickable: false,
  },
}`,...(s=(p=t.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};var c,l,F;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSCard, FSSpan },
    setup() {
      return { args, ColorEnum };
    },
    inheritAttrs: false,
    template: \`
    <div
        style="display: flex; flex-direction: row; gap: 16px;"
    >
        <FSCard
        v-bind="args"
        variant="background"
        >
        <FSSpan>Variant : background</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        variant="standard"
        >
        <FSSpan>Variant : standard</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        variant="full"
        >
        <FSSpan>Variant : full</FSSpan>
        </FSCard>
        <FSCard
        v-bind="args"
        :color="[ColorEnum.Primary, ColorEnum.Error]"
        variant="gradient"
        >
        <FSSpan>Variant : gradient</FSSpan>
        </FSCard>
    </div>
    \`
  }),
  args: {
    padding: '16px',
    color: ColorEnum.Primary
  },
}`,...(F=(l=e.parameters)==null?void 0:l.docs)==null?void 0:F.source}}};var m,C,g;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: (args) => ({
    components: {
      FSCard,
      FSSpan,
      FSIcon
    },
    setup() {
      return { args, ColorEnum };
    },
    inheritAttrs: false,
    template: \`
    <div
        style="display: flex; flex-direction: row; gap: 16px;"
    >
        <FSCard
            v-bind="args"
            href="https://dative-gpi.com"
        >
          <FSSpan>
            Href
          </FSSpan>
        </FSCard>
        <FSCard
            v-bind="args"
            :to="{ name: 'About' }"
        >
          <FSSpan>
            Router Link
          </FSSpan>
        </FSCard>
       <FSCard
            v-bind="args" 
            @click="() => console.log('Card clicked')"
        >
            <template #default="{ contentVariant }">
                <FSIcon
                    icon="mdi-check"
                    :variant="contentVariant"
                    color="error"
                    size="16"
                />
                <FSSpan>
                  Clickable event
                </FSSpan>
            </template>
        </FSCard>
        <FSCard
          :clickable="true"
          type="submit"
          v-bind="args"
        >
            <FSIcon
                icon="mdi-check"
                size="16"
            />
            <FSSpan>
              Clickable submit
            </FSSpan>
        </FSCard>
    </div>
    \`
  }),
  args: {
    padding: '16px',
    color: ColorEnum.Primary,
    variant: 'standard'
  },
}`,...(g=(C=o.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};export{o as Clickables,t as Default,e as Variants,B as __namedExportsOrder,R as default};
