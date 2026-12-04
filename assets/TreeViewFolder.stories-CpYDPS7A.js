import{ad as v,c as S,ae as h,af as s,ah as d,m as y,al as b,am as u,an as T,ao as C,ak as x}from"./iframe-Bns9NQvz.js";import{F as k}from"./FSTreeViewField-Cl7Q675a.js";import{F as f}from"./FSIcon-BvPbSLLd.js";import{u as _}from"./useTreeView-frZW7GeR.js";import{u as $}from"./useFolders-DcgFtzmP.js";import{F as q}from"./FSCol-BisTvxip.js";import"./preload-helper-Dp1pzeXC.js";import"./FSDialogMenu-BEHqxeXN.js";import"./FSCard-56BXbROH.js";import"./FSRow-BXtkxrak.js";import"./css-BndYlxap.js";import"./useBreakpoints-CjVfPaIT.js";import"./FSRouterLink--Gzry7sP.js";import"./useColors-DMslDC7c.js";import"./VProgressCircular-qEQFvE5y.js";import"./color-CsOgBmzK.js";import"./intersectionObserver-BY0nEVbd.js";import"./size-BQfbS-ay.js";import"./VDialog-DbGyFCi4.js";import"./VOverlay-BnYE_mqJ.js";import"./easing-DY7PVvcf.js";import"./anchor-DRO528L2.js";import"./lazy-Bqch8qpe.js";import"./router-0hoWCn6U.js";import"./scopeId-CjhUNWqp.js";import"./transition-C8IOkPaZ.js";import"./forwardRefs-C-GTDzx5.js";import"./dialog-transition-DdGZtZ0M.js";import"./VDefaultsProvider-WoZXdPOe.js";import"./FSTextField-CyO0HPs8.js";import"./FSBaseField-CR5JCyEZ.js";import"./FSSpan-BnfpebKd.js";import"./useSlots-CBaAnHrY.js";import"./FSButton-Cxf3xCJ4.js";import"./FSText-BTB6CV5U.js";import"./useRules-DOLDUG5s.js";import"./VTextField-1IaMFE0y.js";import"./VField-umRrF5jY.js";import"./index-7Dv9tkVR.js";import"./VLabel-CkDZnaC1.js";import"./VInput-COJnSzAm.js";import"./VIcon-Ctw1uxON.js";import"./density-Ck3Cgj2J.js";import"./loader-VtoTlu5j.js";import"./VProgressLinear-BPrzk_ow.js";import"./rounded-DRXG9ws9.js";import"./index-D-xfs-_K.js";import"./FSCheckbox-DD0P6lia.js";import"./VCheckboxBtn-CgsYi_hl.js";import"./VSelectionControl-CWX15DCV.js";import"./index-CkJBgXCJ.js";import"./FSTreeView-C6uCB4uH.js";import"./FSLoader-BpePMl0Q.js";import"./elevation--aePn05g.js";import"./VList-DkBFUun_.js";import"./border-Dyg7DZSZ.js";import"./variant-BDAFCXz4.js";import"./VImg-d5paW-Z_.js";import"./VDivider-BIVBcdtM.js";import"./VBtn-DsOa8P18.js";import"./group-BB8kWo1e.js";import"./position-DrIlzl13.js";import"./filter-9UjPSEHs.js";import"./FSFadeOut-C3ICZZWc.js";import"./FSRadio-yuyi4_hj.js";import"./FSMenu-Bew_QLX1.js";import"./VMenu-CNL8KkVA.js";import"./composableFactory-rf5m9pV5.js";import"./pathCrumb-Db-cq5HI.js";import"./base-CpwnInk9.js";const O=v({name:"FSTreeViewFolder",components:{FSTreeViewField:k,FSIcon:f},props:{folderFilters:{type:Object,required:!1,default:null},exclude:{type:String,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1}},emits:["update:modelValue"],setup(e,{emit:r}){const{getMany:p,fetching:a,entities:l}=$(),i=S(()=>e.exclude?l.value.filter(n=>n.id!==e.exclude&&!n.path.some(V=>V.id===e.exclude)):l.value),m=()=>p({...e.folderFilters}),{onUpdate:o}=_(i,[()=>e.folderFilters],r,m);return{fetchingFolders:a,folders:i,onUpdate:o}}});function U(e,r,p,a,l,i){const m=b("FSTreeViewField");return u(),s(m,y({multiple:e.$props.multiple,loading:e.fetchingFolders,items:e.folders,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"menu-prepend":d(({item:o})=>[o.icon?(u(),s(f,{key:0},{default:d(()=>[T(C(o.icon),1)]),_:2},1024)):x("",!0)]),_:1},16,["multiple","loading","items","modelValue","onUpdate:modelValue"])}const w=h(O,[["render",U]]),Re={title:"Core/Components/TreeViews/TreeViewFolder",component:w,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},t={args:{args:{value1:null,value2:null,value3:null}},render:(e,{argTypes:r})=>({components:{FSTreeViewFolder:w,FSCol:q},props:Object.keys(r),setup(){return{...e}},template:`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>`})},We=["Variations"];var c,F,g;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSTreeViewFolder, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSTreeViewFolder
        label="Folder"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with multiple selection"
        :multiple="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSTreeViewFolder
        label="Folder with sawn branch"
        exclude="1"
        v-model="args.value3"
      />
    </FSCol>\`
  })
}`,...(g=(F=t.parameters)==null?void 0:F.docs)==null?void 0:g.source}}};export{t as Variations,We as __namedExportsOrder,Re as default};
