import{af as V,a4 as v,r as C,c,Q as F,aw as y,ag as A,ah as b,ai as w,ay as T,m as k,an as $,ao as B,aj as I,at as P,au as _,av as K}from"./iframe-C6XcUpek.js";import{F as U}from"./FSAutocompleteField-BYtu5uwB.js";import{F as j}from"./FSCol-D0cfG9wp.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-B6USTu7q.js";import"./FSTextField-CtG38UfA.js";import"./FSBaseField-BGcmCVNx.js";import"./FSSpan-CZVQP_Q4.js";import"./useBreakpoints-jluQhiiN.js";import"./useSlots-q4jxVzfx.js";import"./FSRow-DTqjarAx.js";import"./css-DRrVMwlv.js";import"./useColors-B7w7mNm3.js";import"./FSButton-B20F41Dg.js";import"./FSRouterLink-C1FAT5Cs.js";import"./FSText-ByvVNocT.js";import"./FSIcon-BJ6xlTRl.js";import"./VIcon-CP--Ny1S.js";import"./color-tFOZ4N26.js";import"./size-7DzDip6s.js";import"./FSCard-CKKbtyWX.js";import"./VProgressCircular-DwdRW7VI.js";import"./intersectionObserver-3urkT1sl.js";import"./useRules-BEprJMJf.js";import"./VTextField-C1F91dtj.js";import"./VField-BWDHCCAA.js";import"./index-CQnHMG20.js";import"./transition-CmB_j7Dq.js";import"./VLabel-oNnt0eYQ.js";import"./VInput-C4uvAjLJ.js";import"./density-BkucZmPB.js";import"./loader-Cwi_YUaF.js";import"./VProgressLinear-C5RAIKzb.js";import"./anchor-DV1FndHI.js";import"./rounded-BWTlvFTj.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-CAo0xeaA.js";import"./forwardRefs-C-GTDzx5.js";import"./index-CuNRufVb.js";import"./FSDialogMenu-Du2tv76z.js";import"./VDialog-MrmjKX-Y.js";import"./VOverlay-BRkUYhCX.js";import"./lazy-dbb2aW4f.js";import"./router-DDH90FhI.js";import"./scopeId-BvjwtmQS.js";import"./dialog-transition-C4wsq7PL.js";import"./FSSlideGroup-B7spHzLT.js";import"./FSButtonNextIcon-CkRyPNOh.js";import"./VSlideGroup-CQDjKM_t.js";import"./group-BZ-gnG0e.js";import"./VSlideGroupItem-Bqwoo6bM.js";import"./FSToggleSet-uVJu7AKE.js";import"./FSWrapGroup-B-ZxpfwJ.js";import"./FSCheckbox-BmW6Tfkg.js";import"./VCheckboxBtn-lT74oWI5.js";import"./VSelectionControl-CNGry0FB.js";import"./index-V1uoEC5M.js";import"./FSFadeOut-Dpe-S69L.js";import"./FSLoader-CDG58GE4.js";import"./elevation-DRkgCbs_.js";import"./FSRadio-fSTxarwk.js";import"./VSelect-WlgpYCHf.js";import"./VList-BwrI6rR0.js";import"./border-cN0-EFWs.js";import"./variant-D_kav9zF.js";import"./VImg-CSoXHrHq.js";import"./VDivider-Cnr9FD91.js";import"./VMenu-DkO-z7uz.js";import"./filter-Dw9O-nCm.js";const q=V({name:"FSAutocompleteTag",components:{FSAutocompleteField:U},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:a}){const{$tr:d}=v(),i=C([]),s=c(()=>e.items.concat(i.value)),u=c(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??d("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),n=t=>{a("update:modelValue",t==null?void 0:t.map(o=>s.value.find(p=>p.id===o)))},r=t=>{a("update:modelValue",[...e.modelValue??[],{id:y(),label:t,isCustom:!0}])},l=t=>{t.key==="Backspace"&&a("update:modelValue",[...e.modelValue??[]])};return F(()=>e.modelValue,t=>{var o;t&&(i.value=((o=e.modelValue)==null?void 0:o.filter(p=>p.isCustom))??[])},{immediate:!0}),{innerPlaceholder:u,innerItems:s,onUpdateModelValue:n,onAddItem:r,onKeydown:l}}});function O(e,a,d,i,s,u){var r;const n=$("FSAutocompleteField");return B(),b(n,k({placeholder:e.innerPlaceholder,items:e.innerItems,showSearch:!0,multiple:!0,modelValue:(r=e.modelValue)==null?void 0:r.map(l=>l.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),w({_:2},[T(e.$slots,(l,t)=>({name:t,fn:I(o=>[P(e.$slots,t,_(K(o)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const S=A(q,[["render",O]]),xe={title:"Shared/Components/Input fields/AutocompleteTag",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},m={args:{args:{items:[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],value1:null,value2:null}},render:e=>({components:{FSAutocompleteTag:S,FSCol:j},props:Object.keys(e),setup(){return{...e}},template:`
    <FSCol>
      <FSAutocompleteTag
        label="Default items and new value"
        :items="args.items"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTag
        label="New value"
        v-model="args.value2"
      />
    </FSCol>`})},et=["Variations"];var g,f,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    args: {
      items: [
        {id: "1", label: "Alpha" , isCustom: false},
        {id: "2", label: "Beta"  , isCustom: false},
        {id: "3", label: "Charly", isCustom: false}
      ],
      value1: null,
      value2: null
    }
  },
  render: (args) => ({
    components: { FSAutocompleteTag, FSCol },
    props: Object.keys(args),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAutocompleteTag
        label="Default items and new value"
        :items="args.items"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteTag
        label="New value"
        v-model="args.value2"
      />
    </FSCol>\`
  })
}`,...(h=(f=m.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};export{m as Variations,et as __namedExportsOrder,xe as default};
