import{F as c}from"./FSTile-v4On63MG.js";import{F as a}from"./FSModelTileUI-CFh-4bEF.js";import{aa as f,Q as V,ag as b,ah as i,m as y,am as F,an as s}from"./iframe-D8phHAxG.js";import{F as g}from"./FSLoadTile-DJD68GNw.js";import{a as S}from"./useModels-BkFKQ2jf.js";import{a as T,b as I}from"./properties-Qw-O9fbT.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./FSCheckbox-B1rqAk5J.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSCol-BbYZQNrG.js";import"./useRules-CfCmZpMj.js";import"./attrs-MHE5gvkP.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./density-D6dIbi6y.js";import"./index-Deb6ziTb.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./FSSimpleTileUI-Cy5b825D.js";import"./FSIconCard-Kh_kvU4c.js";import"./FSImage-Cksxr9_k.js";import"./FSImageUI-FAFw-rp7.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./VImg-D-mh1uH4.js";import"./rounded-ClCisKvx.js";import"./index-C-jEX435.js";import"./useImages-Cz2ykX5M.js";import"./composableFactory-CmxYIqxe.js";import"./base-CmdGny12.js";import"./useAppAuthToken-BOlK338C.js";import"./preload-helper-Dp1pzeXC.js";import"./modelInfos-C734A82I.js";import"./base-CEp_TJuG.js";const M=f({name:"FSModelTile",components:{FSModelTileUI:a,FSLoadTile:g},props:{modelId:{type:String,required:!0},modelValue:{type:Boolean,required:!1,default:!1},selectable:{type:Boolean,required:!1,default:!0}},emits:["update:modelValue"],setup(e){const{get:o,getting:l,entity:p}=S();return V(()=>e.modelId,()=>{o(e.modelId)},{immediate:!0}),{props:e,getting:l,entity:p}}});function $(e,o,l,p,C,k){return e.getting?(s(),i(g,{key:0,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[0]||(o[0]=m=>e.$emit("update:modelValue",m))},null,8,["selectable","modelValue"])):e.entity?(s(),i(a,y({key:1,imageId:e.entity.imageId,label:e.entity.label,code:e.entity.code,selectable:e.props.selectable,modelValue:e.props.modelValue,"onUpdate:modelValue":o[1]||(o[1]=m=>e.$emit("update:modelValue",m))},e.$attrs),null,16,["imageId","label","code","selectable","modelValue"])):F("",!0)}const r=b(M,[["render",$]]),Te={title:"Core/Components/Tiles/Model",component:r,tags:["autodocs"],argTypes:{...I([a,c],r),...T(r),modelId:{control:"select",options:["1","2"]}}},t={render:e=>({components:{FSModelTile:r},setup(){return{args:e}},template:`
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
