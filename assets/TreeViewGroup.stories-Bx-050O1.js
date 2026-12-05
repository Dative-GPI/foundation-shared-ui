import{aa as b,c as S,af as h,ag as n,ai as u,m as y,am as s,an as G,ao as T,al as C}from"./iframe-De564Lvy.js";import{F as f}from"./FSTreeViewField-JcXpyxDL.js";import{_ as v}from"./FSIcon-jJ3SMmGH.js";import{u as x}from"./useTreeView-BNJI83Hz.js";import{u as k}from"./useGroups-C8WE9pm7.js";import{F as _}from"./FSCol-DWYCFRJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-CxiZ8j07.js";import"./FSCard-Czht5O4F.js";import"./FSRow-Bc1yQcyV.js";import"./css-B2gyzWSq.js";import"./useBreakpoints-B_yvx5Ag.js";import"./FSRouterLink-DPG4bpex.js";import"./useColors-BWhAc6hj.js";import"./VProgressCircular-BLQwFda8.js";import"./color-Dew67lZ5.js";import"./intersectionObserver-CGOawXOz.js";import"./size-DwV3e8PF.js";import"./VDialog-DiK9qHcN.js";import"./VOverlay-CX2SSTzI.js";import"./easing-DY7PVvcf.js";import"./anchor-CCs4m8hj.js";import"./lazy-BzoR2zsH.js";import"./router-h-H0GcNS.js";import"./scopeId-DinhqSzg.js";import"./transition-CF66bC4x.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-CxNM7quQ.js";import"./VDefaultsProvider-CykbZMRH.js";import"./FSTextField-BcWANB9A.js";import"./FSBaseField-pEuhmNA0.js";import"./FSSpan-NdrW4Ufv.js";import"./useSlots-BcFBxyLv.js";import"./FSButton-g4jUB-bX.js";import"./FSText-CNxgkCgG.js";import"./attrs-MHE5gvkP.js";import"./useRules-Djw0cvfd.js";import"./VTextField-CV0iuRnu.js";import"./VField-DX4H6ylp.js";import"./index-VQR60qMC.js";import"./VLabel-sK8Ev69S.js";import"./VInput-DewRWV_j.js";import"./VIcon-CSI-R79Y.js";import"./density-Bl9AYoQi.js";import"./loader-BzuVwr0b.js";import"./VProgressLinear-Z731IhGj.js";import"./rounded-CAyt5aWE.js";import"./index-3iFR3_JY.js";import"./FSCheckbox-CMJTx6IY.js";import"./VCheckboxBtn-C7Noa2vL.js";import"./VSelectionControl-7yZRjnbi.js";import"./index-CvTcGn1x.js";import"./FSTreeView-DrXMcMms.js";import"./FSLoader-oAg19riV.js";import"./elevation-CXA75yB2.js";import"./VList-Cct5S5Eq.js";import"./border-xqhRW8E0.js";import"./variant-dau4E0HH.js";import"./VImg-CaNpXLnj.js";import"./VBtn-CHsOhFQP.js";import"./group-ChN9oS04.js";import"./position-CtsBhOvI.js";import"./filter-CZLykSyj.js";import"./FSFadeOut-BYwklNOo.js";import"./FSRadio-BOhByRU8.js";import"./FSMenu-CoNazeOS.js";import"./VMenu-DO-Omwql.js";import"./composableFactory-CgvDcGkH.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Cba2z5b0.js";const $=b({name:"FSTreeViewGroup",components:{FSTreeViewField:f,FSIcon:v},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:p}){const{getMany:l,fetching:m,entities:t}=k(),i=S(()=>e.exclude?t.value.filter(a=>a.id!==e.exclude&&!a.path.some(V=>V.id===e.exclude)):t.value),r=()=>l({...e.groupFilters}),{onUpdate:F}=x(i,[()=>e.groupFilters],p,r);return{props:e,fetchingGroups:m,groups:i,onUpdate:F}}});function q(e,p,l,m,t,i){return s(),n(f,y({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":u(({item:r})=>[r.icon?(s(),n(v,{key:0},{default:u(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h($,[["render",q]]),Qe={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:_},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},Re=["Variations"];var d,c,g;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(g=(c=o.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};export{o as Variations,Re as __namedExportsOrder,Qe as default};
