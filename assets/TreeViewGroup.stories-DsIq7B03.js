import{aa as v,c as S,ag as b,ah as u,aj as s,m as h,an as y,ao as d,ap as G,aq as T,am as C}from"./iframe-BaLUPea1.js";import{F as x}from"./FSTreeViewField-eg4WcYry.js";import{F}from"./FSIcon-DaXlGfLM.js";import{u as k}from"./useTreeView-BTuiA0L0.js";import{u as q}from"./useGroups-Dh54L-bU.js";import{F as _}from"./FSCol-dFQJg_tX.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-D0CMFxGE.js";import"./FSCard-DghSOp7A.js";import"./FSRow-DEtD5hfe.js";import"./css-C8MPQhzd.js";import"./useBreakpoints-mHBqkfQZ.js";import"./FSRouterLink-5eAAfS-F.js";import"./useColors-DQuKylj3.js";import"./VProgressCircular-D_dJsYjM.js";import"./color-Dswuju6C.js";import"./intersectionObserver-Ccqvfd_E.js";import"./size-xPJcOEsw.js";import"./VDialog-DJ-nbMSG.js";import"./VOverlay-DrH2TwTu.js";import"./easing-DY7PVvcf.js";import"./anchor-B2pFNVeY.js";import"./lazy-B9IDCka2.js";import"./router-CpU6c2kN.js";import"./scopeId-BOjS5wsO.js";import"./transition-BGx4dyRK.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-yHqngvFA.js";import"./VDefaultsProvider-hogOzKZg.js";import"./FSTextField-IaYCJNe9.js";import"./FSBaseField-B3auIiMI.js";import"./FSSpan-BXGPCEyL.js";import"./useSlots-PshumQhB.js";import"./FSButton-4CHE5SBg.js";import"./FSText-D9E-gXV9.js";import"./attrs-MHE5gvkP.js";import"./useRules-CcH8zU3k.js";import"./VTextField-BVtiWYy0.js";import"./VField-DOXuyL5n.js";import"./index-Bvdor4wQ.js";import"./VLabel-BPHFbvxB.js";import"./VInput-DT7spkfJ.js";import"./VIcon-Cf7iXit6.js";import"./density-BO_3Fu6Z.js";import"./loader-CS1ocUGi.js";import"./VProgressLinear-0pMsV59u.js";import"./rounded-BmqS52hG.js";import"./index-5jHbMU5G.js";import"./FSCheckbox-xRO4DLnd.js";import"./VCheckboxBtn-WI-wAUQo.js";import"./VSelectionControl-DVbBdQYJ.js";import"./index-DQw4OJGR.js";import"./FSTreeView-DWkpD8_Y.js";import"./FSLoader-BCE0Ug7E.js";import"./elevation-C_ATaTfY.js";import"./VList-4MCYppF9.js";import"./border-C5_7ChDw.js";import"./variant-DrXXqKVK.js";import"./VImg-CDlrZXeL.js";import"./VDivider-Dhg9JtTj.js";import"./VBtn-BlajxceP.js";import"./group-DY1Hs-_W.js";import"./position-ucbMbeRD.js";import"./filter-DK5O-fj_.js";import"./FSFadeOut-CmsJ6mTA.js";import"./FSRadio-j6SnXYAZ.js";import"./FSMenu-DR4Wg9gt.js";import"./VMenu-sZm-xXtX.js";import"./composableFactory-BGKFFg4n.js";import"./pathCrumb-Db-cq5HI.js";import"./base-D7_ACz97.js";const $=v({name:"FSTreeViewGroup",components:{FSTreeViewField:x,FSIcon:F},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:l}){const{getMany:m,fetching:a,entities:t}=q(),i=S(()=>e.exclude?t.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):t.value),p=()=>m({...e.groupFilters}),{onUpdate:r}=k(i,[()=>e.groupFilters],l,p);return{props:e,fetchingGroups:a,groups:i,onUpdate:r}}});function j(e,l,m,a,t,i){const p=y("FSTreeViewField");return d(),u(p,h({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:r})=>[r.icon?(d(),u(F,{key:0},{default:s(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=b($,[["render",j]]),We={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:_},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},Xe=["Variations"];var c,g,f;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{o as Variations,Xe as __namedExportsOrder,We as default};
