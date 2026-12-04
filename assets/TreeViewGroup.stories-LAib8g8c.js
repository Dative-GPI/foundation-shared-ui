import{ad as v,c as S,ae as b,af as u,ah as s,m as y,al as h,am as d,an as G,ao as T,ak as C}from"./iframe-BA_5j3Yx.js";import{F as $}from"./FSTreeViewField-Bz0WyK1N.js";import{F}from"./FSIcon-VHWSg40z.js";import{u as k}from"./useTreeView-gQNZ32yU.js";import{u as x}from"./useGroups-BXDwiJd8.js";import{F as _}from"./FSCol-DsQBcOF1.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BgQ2Rglg.js";import"./FSCard-lj7OQw6v.js";import"./FSRow-DXg4tkDj.js";import"./css-BG3pk8St.js";import"./useBreakpoints-D9vy3l3Y.js";import"./FSRouterLink-BYy7ekAH.js";import"./useColors-DoMEMiiA.js";import"./VProgressCircular-C_aG1KR6.js";import"./color-D0naL10Y.js";import"./intersectionObserver-BPbDnlb2.js";import"./size-CIMC8sfB.js";import"./VDialog-C4B9kc5o.js";import"./VOverlay-CRZbzWX5.js";import"./easing-DY7PVvcf.js";import"./anchor-BH1qGRT6.js";import"./lazy-ChmA0NFJ.js";import"./router-DZE3r695.js";import"./scopeId-DoDtofjg.js";import"./transition-D8CuXEPr.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DRNlfdWm.js";import"./VDefaultsProvider-B9PItuzT.js";import"./FSTextField-CfNRjohq.js";import"./FSBaseField-BqsZ3yfA.js";import"./FSSpan-B4FaiMu-.js";import"./useSlots-198ZAz2t.js";import"./FSButton-KNHNJCt6.js";import"./FSText-D7oq31NB.js";import"./useRules-ilGMijOd.js";import"./VTextField-9mVyUoo_.js";import"./VField-D-JQiGZd.js";import"./index-BKzF_qPE.js";import"./VLabel-ClZrJ-dm.js";import"./VInput-PIBurckS.js";import"./VIcon-cOSes0AN.js";import"./density-CwoznOpw.js";import"./loader-N-DgLuGw.js";import"./VProgressLinear-5SaN0y5Y.js";import"./rounded-FgSGa9rN.js";import"./index-B8NMjeEA.js";import"./FSCheckbox-f3s3G2KI.js";import"./VCheckboxBtn-CMcM03Ph.js";import"./VSelectionControl-0IHuryyM.js";import"./index-CMzvHKHp.js";import"./FSTreeView-DCkYVkRi.js";import"./FSLoader-B5BUhDEP.js";import"./elevation-ElXkXt10.js";import"./VList-BtsohZTT.js";import"./border-ehC9FR05.js";import"./variant-D0RrrqNC.js";import"./VImg-NchEJ6yF.js";import"./VDivider-B8gh4fHe.js";import"./VBtn-D-LhJ3dz.js";import"./group-DfpjW3zB.js";import"./position-DEQ_0uLx.js";import"./filter-DiBv2Dzq.js";import"./FSFadeOut-D_aY6XOv.js";import"./FSRadio-gHQ-ylu4.js";import"./FSMenu-7c0ofHCz.js";import"./VMenu-uGQ08lLr.js";import"./composableFactory-dL1w0j3x.js";import"./pathCrumb-Db-cq5HI.js";import"./base-D9UyQI5D.js";const q=v({name:"FSTreeViewGroup",components:{FSTreeViewField:$,FSIcon:F},props:{groupFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:a,fetching:m,entities:i}=x(),p=S(()=>e.exclude?i.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):i.value),l=()=>a({...e.groupFilters}),{onUpdate:o}=k(p,[()=>e.groupFilters],r,l);return{fetchingGroups:m,groups:p,onUpdate:o}}});function O(e,r,a,m,i,p){const l=h("FSTreeViewField");return d(),u(l,y({label:e.$props.label??e.$tr("ui.common.group","Group"),multiple:e.$props.multiple,loading:e.fetchingGroups,items:e.groups,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":s(({item:o})=>[o.icon?(d(),u(F,{key:0},{default:s(()=>[G(T(o.icon),1)]),_:2},1024)):C("",!0)]),_:1},16,["label","multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=b(q,[["render",O]]),Re={title:"Core/Components/TreeViews/TreeViewGroup",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null}},render:(e,{argTypes:r})=>({components:{FSTreeViewGroup:w,FSCol:_},props:Object.keys(r),setup(){return{...e}},template:`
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
    </FSCol>`})},We=["Variations"];var c,g,f;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTreeViewGroup, FSCol },
    props: Object.keys(argTypes),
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
}`,...(f=(g=t.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};export{t as Variations,We as __namedExportsOrder,Re as default};
