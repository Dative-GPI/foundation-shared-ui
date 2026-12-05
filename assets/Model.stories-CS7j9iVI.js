import{F as c}from"./FSTile-RKM1Dnuc.js";import{F as a}from"./FSModelTileUI-VXaIhouL.js";import{ag as f,Q as V,ah as b,ai as i,m as y,an as F,ao as s}from"./iframe-ChWg1bO0.js";import{F as g}from"./FSLoadTile-DVcz5y98.js";import{a as S}from"./useModels-Y7nWV2Oo.js";import{a as T,b as I}from"./properties-Bh9z9y1n.js";import"./FSCard-B5u5-E6q.js";import"./FSRow-BXp5ti0G.js";import"./css-COcwi08l.js";import"./useBreakpoints-CwUsbGmo.js";import"./FSRouterLink-CF3ryPgf.js";import"./useColors-is7B3m9j.js";import"./VProgressCircular-Cr5R5rQ4.js";import"./color-D4e_dZpm.js";import"./intersectionObserver-D-TFQjrw.js";import"./size-CngttphG.js";import"./FSCheckbox-CIwd1V_q.js";import"./FSIcon-Bp3sTx73.js";import"./VIcon-DaRJxL6b.js";import"./FSSpan-77fyAZvC.js";import"./useSlots-DBH3ABeW.js";import"./FSCol-COe1NFk4.js";import"./useRules-BMprzCjs.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-BvWYl0In.js";import"./VSelectionControl-CYtfIvGR.js";import"./density-OKRASUA3.js";import"./index-DhraZP1z.js";import"./VLabel-8FdqaVPU.js";import"./VInput-qaCOmFrR.js";import"./index-rGAyaoUO.js";import"./transition-DD5wxsg9.js";import"./FSSimpleTileUI-BVWsgJb3.js";import"./FSIconCard-D9YxgpgX.js";import"./FSImage-C5_6zqyA.js";import"./FSImageUI-B73LTKgq.js";import"./FSLoader-g1qUD_xw.js";import"./elevation-DiSDk9It.js";import"./VImg-C0XMNFpw.js";import"./rounded-BtWJHexY.js";import"./index-DPanDaW9.js";import"./useImages-espLT7Nm.js";import"./composableFactory-_-_URc74.js";import"./base-CmdGny12.js";import"./useAppAuthToken-CQBWLJw3.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-DUUtR_BO.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    `}),args:{modelId:"1"}},Ie=["Default"];var n,d,u;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FSModelTile },
    setup() {
      return { args };
    },
    template: \`
      <FSModelTile
        v-model="args.modelValue"
        v-bind="args"
      />
    \`,
  }),
  args: {
    modelId: '1',
  },
}`,...(u=(d=t.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{t as Default,Ie as __namedExportsOrder,Te as default};
