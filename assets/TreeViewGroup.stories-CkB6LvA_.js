import{aa as b,c as h,ag as S,ah as n,aj as u,m as y,an as s,ao as G,ap as T,am as C}from"./iframe-D8phHAxG.js";import{F as f}from"./FSTreeViewField-BxZljnsy.js";import{F as v}from"./FSIcon-CZJwt2jm.js";import{u as x}from"./useTreeView-CQcZT9TZ.js";import{u as k}from"./useGroups-Eqsa31F6.js";import{F as $}from"./FSCol-BbYZQNrG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-AqlJfOA0.js";import"./FSCard-D6zrEzCn.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useBreakpoints-8x5inhSQ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./useColors-DVdtQ7FF.js";import"./VProgressCircular-BFtFwPSB.js";import"./color-B7y0ijVh.js";import"./intersectionObserver-BzXSzSP9.js";import"./size-uXDBcgdp.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./easing-DY7PVvcf.js";import"./anchor-CvqH9JUs.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./transition-zBH6gLA1.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-C7HzX9Vd.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./FSSpan-5deBeXaD.js";import"./useSlots-BbVg3zx4.js";import"./FSButton-DWPN6ylZ.js";import"./FSText-BQXKAHto.js";import"./attrs-MHE5gvkP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./index-DjGoTPr7.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./VIcon-CVN2DWbN.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./rounded-ClCisKvx.js";import"./index-C-jEX435.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSTreeView-Dtr3tHUl.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VBtn-CgxPacH6.js";import"./group-8JIuoJiM.js";import"./position-BAtZm6P0.js";import"./filter-B9jCR8Cm.js";import"./FSFadeOut-PafrrtYq.js";import"./FSRadio-BDQssvKd.js";import"./FSMenu-CGkEZsSB.js";import"./VMenu-D1pjVpoz.js";import"./composableFactory-CmxYIqxe.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CEp_TJuG.js";const q=b({name:"FSTreeViewGroup",components:{FSTreeViewField:f,FSIcon:v},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:p}){const{getMany:l,fetching:m,entities:t}=k(),i=h(()=>e.exclude?t.value.filter(a=>a.id!==e.exclude&&!a.path.some(V=>V.id===e.exclude)):t.value),r=()=>l({...e.groupFilters}),{onUpdate:F}=x(i,[()=>e.groupFilters],p,r);return{props:e,fetchingGroups:m,groups:i,onUpdate:F}}});function j(e,p,l,m,t,i){return s(),n(f,y({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":u(({item:r})=>[r.icon?(s(),n(v,{key:0},{default:u(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=S(q,[["render",j]]),Re={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:$},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>`})},We=["Variations"];var d,c,g;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args) => ({
    components: { FSTreeViewGroup, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewGroup
        label="Group"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewGroup
        label="Group with sawn branch"
        exclude="12"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(g=(c=o.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{o as Variations,We as __namedExportsOrder,Re as default};
