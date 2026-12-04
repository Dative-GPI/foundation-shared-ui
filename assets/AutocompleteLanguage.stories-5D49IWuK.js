var C=Object.defineProperty;var V=(e,t,o)=>t in e?C(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var a=(e,t,o)=>V(e,typeof t!="symbol"?t+"":t,o);import{aZ as $,ad as k,a3 as D,c as u,ae as U,af as g,ah as s,m as T,al as _,am as d,an as q,ao as G,ak as B}from"./iframe-DXtIDDGi.js";import{F as M}from"./FSAutocompleteField-Yd6VNC3J.js";import{F as h}from"./FSIcon-DgFNltrl.js";import{C as N}from"./composableFactory-BFCuaLUG.js";import{G as O}from"./base-CmdGny12.js";import{u as j}from"./useAutocomplete-C9gf1PjA.js";import{F as x}from"./FSCol-Xbj7V-5e.js";import"./preload-helper-Dp1pzeXC.js";import"./FSSearchField-D2zdwnAE.js";import"./FSTextField-ucnxP3l7.js";import"./FSBaseField-CicpQd_5.js";import"./FSSpan-Bp9Bjgpc.js";import"./useBreakpoints-NU2m1vFX.js";import"./useSlots-DAYNJ7Da.js";import"./FSRow-BXvpFw5b.js";import"./css-J5INed-7.js";import"./useColors-DbidNPa-.js";import"./FSButton-k88LjDrh.js";import"./FSRouterLink-CJmS8FXl.js";import"./FSText-CvrXZ9l8.js";import"./FSCard-C4Y7iaLs.js";import"./VProgressCircular-C78jtxRu.js";import"./color-CiZNKEHW.js";import"./intersectionObserver-DE_1t0jw.js";import"./size-BYy0uziP.js";import"./useRules-A47m6nC8.js";import"./VTextField-Dn2cPFL2.js";import"./VField-D0HKL7t8.js";import"./index-KqrmgjWc.js";import"./transition-9tt8Ko_E.js";import"./VLabel-rvESlPiW.js";import"./VInput-B-gvObcH.js";import"./VIcon-CWz0YBAd.js";import"./density-DjRrwrpK.js";import"./loader-B4YLcC0o.js";import"./VProgressLinear-gGu_iJU0.js";import"./anchor-DI7QqZxQ.js";import"./rounded-CS5t-qw8.js";import"./easing-DY7PVvcf.js";import"./VDefaultsProvider-DH5p6Q02.js";import"./forwardRefs-C-GTDzx5.js";import"./index-Cb9y5HRs.js";import"./FSDialogMenu-DKbIWEV3.js";import"./VDialog-ICFWMGEV.js";import"./VOverlay-DX98QLj3.js";import"./lazy-B4swKXLK.js";import"./router-CtsEK4aj.js";import"./scopeId-DehnU50u.js";import"./dialog-transition-DtvWpDVb.js";import"./FSSlideGroup-BPOte5xP.js";import"./FSButtonNextIcon-BF_SISD9.js";import"./VSlideGroup-D9-qW5T3.js";import"./group-CNg0JH4X.js";import"./VSlideGroupItem-CsKMfk6q.js";import"./FSToggleSet-Caj-GfYO.js";import"./FSWrapGroup-BeRpXehG.js";import"./FSCheckbox-B9B1ZIkD.js";import"./VCheckboxBtn-C0FTrVqY.js";import"./VSelectionControl-ByepaX_0.js";import"./index-Dphu82nd.js";import"./FSFadeOut-Ch8GedMV.js";import"./FSLoader-BTXtLmr3.js";import"./elevation-BvyDh-WW.js";import"./FSRadio-BIuu5fZv.js";import"./VSelect-DM1zgbBq.js";import"./VList-BngKTfiz.js";import"./border-BfjkqN4K.js";import"./variant-CHfqLUYb.js";import"./VImg-D62Dk3q8.js";import"./VDivider-2ctvbiWL.js";import"./VMenu-CSooX7s1.js";import"./filter-CH2Jx9Qy.js";class v{constructor(t){a(this,"id");a(this,"icon");a(this,"code");a(this,"label");this.id=t.id,this.icon=t.icon,this.code=t.code,this.label=t.label}}class E extends v{constructor(t){super(t)}}const I=()=>`${O()}/languages`,R=new $("language",E).create(e=>e.build(e.addGetMany(I,v),e.addNotify())),P=N.getMany(R),W=k({name:"FSAutocompleteLanguage",components:{FSAutocompleteField:M,FSIcon:h},props:{languageFilters:{type:Object,required:!1,default:null},modelValue:{type:[Array,String],required:!1,default:null},multiple:{type:Boolean,required:!1,default:!1},toggleSetDisabled:{type:Boolean,required:!1,default:!1},label:{type:String,required:!1,default:null}},emits:["update:modelValue"],setup(e,{emit:t}){const{getMany:o,fetching:m,entities:n}=P(),{$tr:p}=D(),i=u(()=>L.value&&m.value),l=u(()=>e.multiple&&e.modelValue?p("autocomplete.language.placeholder","{0} language(s) selected",e.modelValue.length):null),f=w=>o({...e.languageFilters,search:w??void 0}),{toggleSet:y,init:L,onUpdate:A}=j(n,[()=>e.languageFilters],t,f);return{placeholder:l,languages:n,toggleSet:y,loading:i,onUpdate:A}}});function Y(e,t,o,m,n,p){const i=_("FSAutocompleteField");return d(),g(i,T({label:e.$tr("ui.common.language","Language"),toggleSet:!e.$props.toggleSetDisabled&&e.toggleSet,multiple:e.$props.multiple,placeholder:e.placeholder,loading:e.loading,items:e.languages,modelValue:e.$props.modelValue,"onUpdate:modelValue":e.onUpdate},e.$attrs),{"item-prepend":s(({item:l})=>[l.icon?(d(),g(h,{key:0},{default:s(()=>[q(G(l.icon),1)]),_:2},1024)):B("",!0)]),_:1},16,["label","toggleSet","multiple","placeholder","loading","items","modelValue","onUpdate:modelValue"])}const F=U(W,[["render",Y]]),st={title:"Shared/Components/Autocompletes/AutocompleteLanguage",component:F,tags:["autodocs"],argTypes:{onClick:{action:"clicked"}}},r={args:{args:{value1:null,value2:null,value3:null,value4:null}},render:(e,{argTypes:t})=>({components:{FSAutocompleteLanguage:F,FSCol:x},props:Object.keys(t),setup(){return{...e}},template:`
    <FSCol>
      <FSAutocompleteLanguage
        label="Language"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>`})},dt=["Variations"];var c,b,S;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    args: {
      value1: null,
      value2: null,
      value3: null,
      value4: null
    }
  },
  render: (args, { argTypes }) => ({
    components: { FSAutocompleteLanguage, FSCol },
    props: Object.keys(argTypes),
    setup() {
      return { ...args };
    },
    template: \`
    <FSCol>
      <FSAutocompleteLanguage
        label="Language"
        v-model="args.value1"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with toggleset disabled"
        :toggleSetDisabled="true"
        v-model="args.value2"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple"
        :multiple="true"
        v-model="args.value3"
      />
      <div style="width: 100%; border-bottom: 2px dotted lightgrey" />
      <FSAutocompleteLanguage
        label="Language with multiple and toggleSet disabled"
        :multiple="true"
        :toggleSetDisabled="true"
        v-model="args.value4"
      />
    </FSCol>\`
  })
}`,...(S=(b=r.parameters)==null?void 0:b.docs)==null?void 0:S.source}}};export{r as Variations,dt as __namedExportsOrder,st as default};
