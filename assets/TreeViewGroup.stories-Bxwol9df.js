import{aa as b,c as h,ag as S,ah as n,aj as u,m as y,an as s,ao as G,ap as T,am as C}from"./iframe-Cj2ttLEu.js";import{F as f}from"./FSTreeViewField-nIG00p71.js";import{F as v}from"./FSIcon-BBsQHmYN.js";import{u as x}from"./useTreeView-0y2g-ESY.js";import{u as k}from"./useGroups-DJETL9uF.js";import{F as $}from"./FSCol-DHHZv121.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BDoQNSQE.js";import"./FSCard-CxEDYwGB.js";import"./FSRow-BSlmTsCq.js";import"./css-DsfpuPmX.js";import"./useBreakpoints-AKP3XcxB.js";import"./FSRouterLink-BFYwQFcw.js";import"./useColors-nOdo2XZ2.js";import"./VProgressCircular-Dhcfg2kl.js";import"./color-Bv9JFTUI.js";import"./intersectionObserver-Dj6ccKpx.js";import"./size-Bbp2depq.js";import"./VDialog-CqBMPX7-.js";import"./VOverlay-z2HSrnNE.js";import"./easing-DY7PVvcf.js";import"./anchor-CQvTtae8.js";import"./lazy-CGIAKWhl.js";import"./router-BZm7qkai.js";import"./scopeId-CG86n1Mt.js";import"./transition-CN7hegjx.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-dTKbjZ-1.js";import"./VDefaultsProvider-tu-Vxr-2.js";import"./FSTextField-Dg_5M2MH.js";import"./FSBaseField-Dr0Q4XzG.js";import"./FSSpan-DOE4Ga_2.js";import"./useSlots-BCLRn2H4.js";import"./FSButton-rojmkbRL.js";import"./FSText-CsyEJBoc.js";import"./attrs-MHE5gvkP.js";import"./useRules-BLoUbczm.js";import"./VTextField-1tIGNa-i.js";import"./VField-CsCQsDzP.js";import"./index-CrqLqI5l.js";import"./VLabel-Cf7YjJ7N.js";import"./VInput-BkF0QTdO.js";import"./VIcon-CWaX5SSm.js";import"./density-Dm6Mlz-a.js";import"./loader-Cbg3Y0Vf.js";import"./VProgressLinear-RvPbLduh.js";import"./rounded-v9l-in7i.js";import"./index-BbGajGbl.js";import"./FSCheckbox-k4OsyMXy.js";import"./VCheckboxBtn-DdyRYrFv.js";import"./VSelectionControl-ZxFsSXB6.js";import"./index-BUVokY3D.js";import"./FSTreeView-7ikfXkue.js";import"./FSLoader-B_kONFug.js";import"./elevation-DFd_OhsK.js";import"./VList-anxP2ZfH.js";import"./border-Bc8JJ6yi.js";import"./variant-CycCFDKT.js";import"./VImg-CY5Q6A1W.js";import"./VDivider-dVqls8K9.js";import"./VBtn-D8YmihV8.js";import"./group-BBzqqZdw.js";import"./position-BcLJ4qTf.js";import"./filter-D4WrW7qZ.js";import"./FSFadeOut-A_NF1uyt.js";import"./FSRadio-BUPEtPTQ.js";import"./FSMenu-C3RA8a69.js";import"./VMenu-CVjtczrw.js";import"./composableFactory-DT0jZi-t.js";import"./pathCrumb-Db-cq5HI.js";import"./base-Cw0qdHrJ.js";const q=b({name:"FSTreeViewGroup",components:{FSTreeViewField:f,FSIcon:v},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:p}){const{getMany:l,fetching:m,entities:t}=k(),i=h(()=>e.exclude?t.value.filter(a=>a.id!==e.exclude&&!a.path.some(V=>V.id===e.exclude)):t.value),r=()=>l({...e.groupFilters}),{onUpdate:F}=x(i,[()=>e.groupFilters],p,r);return{props:e,fetchingGroups:m,groups:i,onUpdate:F}}});function j(e,p,l,m,t,i){return s(),n(f,y({label:e.props.label??e.$tr("ui.common.group","Group"),multiple:e.props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":u(({item:r})=>[r.icon?(s(),n(v,{key:0},{default:u(()=>[G(T(r.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=S(q,[["render",j]]),Re={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},o={args:{args:{value1:null,value2:null,value3:null}},render:e=>({components:{FSTreeViewGroup:w,FSCol:$},props:Object.keys(e),setup(){return{...e}},template:`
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
