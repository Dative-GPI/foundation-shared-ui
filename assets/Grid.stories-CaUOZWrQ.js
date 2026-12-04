import{F as m}from"./FSGrid-BQxnG3BU.js";import{F as r}from"./FSIcon-BJ6xlTRl.js";import"./iframe-C6XcUpek.js";import"./preload-helper-Dp1pzeXC.js";import"./FSText-ByvVNocT.js";import"./useColors-B7w7mNm3.js";import"./useBreakpoints-jluQhiiN.js";import"./useSlots-q4jxVzfx.js";import"./FSCol-D0cfG9wp.js";import"./css-DRrVMwlv.js";import"./FSRow-DTqjarAx.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";const I={title:"Shared/Components/Lists/Grid",component:m,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},e={args:{args:{items:[{label:"Permission 1",code:"permission1",value:"1"},{label:"Permission 2",code:"permission2",value:"2"},{label:"Permission 3",code:"permission3",value:"3"},{label:"Permission 4",code:"permission4",value:"4"},{label:"Permission 5",code:"permission5",value:"5"}]}},render:i=>({components:{FSGrid:m,FSIcon:r},props:Object.keys(i),setup(){return{...i}},template:`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSGrid
          :items="args.items"
        >
          <template #header="{ item }">
            {{ item.label }}
          </template>
          <template #item-end="{ item }">
            {{ item.value }}
          </template>
          <template #header.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
          <template #item-end.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
        </FSGrid>
      </div>
    </div>`})},P=["Variations"];var n,t,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    args: {
      items: [{
        label: "Permission 1",
        code: "permission1",
        value: "1"
      }, {
        label: "Permission 2",
        code: "permission2",
        value: "2"
      }, {
        label: "Permission 3",
        code: "permission3",
        value: "3"
      }, {
        label: "Permission 4",
        code: "permission4",
        value: "4"
      }, {
        label: "Permission 5",
        code: "permission5",
        value: "5"
      }]
    }
  },
  render: (args) => ({
    components: { FSGrid, FSIcon },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <div style="display: flex; gap: 10px;">
        <FSGrid
          :items="args.items"
        >
          <template #header="{ item }">
            {{ item.label }}
          </template>
          <template #item-end="{ item }">
            {{ item.value }}
          </template>
          <template #header.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
          <template #item-end.permission1="{ item }">
            <FSIcon>
              mdi-check-circle
            </FSIcon>
          </template>
        </FSGrid>
      </div>
    </div>\`
  })
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};export{e as Variations,P as __namedExportsOrder,I as default};
