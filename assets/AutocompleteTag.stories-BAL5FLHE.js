import{aa as v,a4 as C,r as y,c,Q as A,aw as F,ag as b,ah as w,ai as T,av as k,m as $,an as _,aj as B,as as I,at as P,au as K}from"./iframe-D8phHAxG.js";import{_ as V}from"./FSAutocompleteField-CYJ-2Gpd.js";import{F as U}from"./FSCol-BbYZQNrG.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-BpRDHPlC.js";import"./FSTextField-Nd_tPNVP.js";import"./FSBaseField-ChbcRiMv.js";import"./FSSpan-5deBeXaD.js";import"./useBreakpoints-8x5inhSQ.js";import"./useSlots-BbVg3zx4.js";import"./FSRow-DNEYkt72.js";import"./css-6AmbDtvG.js";import"./useColors-DVdtQ7FF.js";import"./FSButton-DWPN6ylZ.js";import"./FSRouterLink-BSVYE6Pe.js";import"./FSText-BQXKAHto.js";import"./FSIcon-CZJwt2jm.js";import"./VIcon-CVN2DWbN.js";import"./color-B7y0ijVh.js";import"./size-uXDBcgdp.js";import"./FSCard-D6zrEzCn.js";import"./VProgressCircular-BFtFwPSB.js";import"./intersectionObserver-BzXSzSP9.js";import"./attrs-MHE5gvkP.js";import"./useRules-CfCmZpMj.js";import"./VTextField-RtN5gHgu.js";import"./VField-BiQu1JKb.js";import"./index-DjGoTPr7.js";import"./transition-zBH6gLA1.js";import"./VLabel-De0wznIc.js";import"./VInput-CqaP9v1g.js";import"./density-D6dIbi6y.js";import"./loader-BgFcNljJ.js";import"./VProgressLinear-r5tY0tfC.js";import"./anchor-CvqH9JUs.js";import"./rounded-ClCisKvx.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-kvFsUXJ9.js";import"./forwardRefs-C-GTDzx5.js";import"./index-C-jEX435.js";import"./FSDialogMenu-AqlJfOA0.js";import"./VDialog-BEySGH5j.js";import"./VOverlay-CVwyCHaz.js";import"./lazy-RonyF57a.js";import"./router-xr1CfVad.js";import"./scopeId-B2G4rueF.js";import"./dialog-transition-C7HzX9Vd.js";import"./FSSlideGroup-Y7fMeMGX.js";import"./FSButtonNextIcon-ChvM0kXs.js";import"./VSlideGroup-DAUkZ3eS.js";import"./group-8JIuoJiM.js";import"./VSlideGroupItem-BOr0F1UM.js";import"./FSToggleSet-BGoO0lhL.js";import"./FSWrapGroup-BdxHCYIg.js";import"./FSCheckbox-B1rqAk5J.js";import"./VCheckboxBtn-S_5wUNet.js";import"./VSelectionControl-BGj84Yk7.js";import"./index-Deb6ziTb.js";import"./FSFadeOut-PafrrtYq.js";import"./FSLoader-lKGC1SNL.js";import"./elevation-HIVNgnQq.js";import"./FSRadio-BDQssvKd.js";import"./VSelect-BYpre1no.js";import"./VList-BYB-nkog.js";import"./border-DxkjDhO0.js";import"./variant-CfiBIABN.js";import"./VImg-D-mh1uH4.js";import"./VDivider-dyDhLdS0.js";import"./VMenu-D1pjVpoz.js";import"./filter-B9jCR8Cm.js";const j=v({name:"FSAutocompleteTag",components:{FSAutocompleteField:V},props:{placeholder:{type:String,required:!1,default:null},items:{type:Array,required:!1,default:()=>[]},modelValue:{type:Array,required:!1,default:()=>[]}},emits:["update:modelValue"],setup(e,{emit:o}){const{$tr:d}=C(),s=y([]),n=c(()=>e.items.concat(s.value)),u=c(()=>{var t;return!e.modelValue||e.modelValue.length===0?null:e.placeholder??d("autocomplete.tag.selecteds","{0} item(s) selected",((t=e.modelValue)==null?void 0:t.length)??0)}),a=t=>{o("update:modelValue",t==null?void 0:t.map(m=>n.value.find(p=>p.id===m)))},r=t=>{o("update:modelValue",[...e.modelValue??[],{id:F(),label:t,isCustom:!0}])},l=t=>{t.key==="Backspace"&&o("update:modelValue",[...e.modelValue??[]])};return A(()=>e.modelValue,t=>{var m;t&&(s.value=((m=e.modelValue)==null?void 0:m.filter(p=>p.isCustom))??[])},{immediate:!0}),{innerPlaceholder:u,innerItems:n,onUpdateModelValue:a,onAddItem:r,onKeydown:l}}});function q(e,o,d,s,n,u){var a;return _(),w(V,$({placeholder:e.innerPlaceholder,items:e.innerItems,showSearch:!0,multiple:!0,modelValue:(a=e.modelValue)==null?void 0:a.map(r=>r.id),"onUpdate:modelValue":e.onUpdateModelValue,"onAdd:item":e.onAddItem,onKeydown:e.onKeydown},e.$attrs),T({_:2},[k(e.$slots,(r,l)=>({name:l,fn:B(t=>[I(e.$slots,l,P(K(t)))])}))]),1040,["placeholder","items","modelValue","onUpdate:modelValue","onAdd:item","onKeydown"])}const S=b(j,[["render",q]]),xe={title:"Shared/Components/Input fields/AutocompleteTag",component:S,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},i={args:{args:{items:[{id:"1",label:"Alpha",isCustom:!1},{id:"2",label:"Beta",isCustom:!1},{id:"3",label:"Charly",isCustom:!1}],value1:null,value2:null}},render:e=>({components:{FSAutocompleteTag:S,FSCol:U},props:Object.keys(e),setup(){return{...e}},template:`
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
    </FSCol>`})},et=["Variations"];var g,f,h;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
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
}`,...(h=(f=i.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};export{i as Variations,et as __namedExportsOrder,xe as default};
