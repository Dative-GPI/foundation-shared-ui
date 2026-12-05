import{aa as y,c as b,af as v,ag as F,ai as r,am as S,b as a,ay as n,ax as t,ao as s}from"./iframe-B8YepOro.js";import{u,a as _}from"./useColors-B6TlYfGH.js";import{F as l}from"./FSCol-BvyOe-yP.js";import{_ as g}from"./FSRow-CiLrY2wG.js";import"./preload-helper-Dp1pzeXC.js";import"./css-BnW3eQ5r.js";import"./useBreakpoints-XKpBvjrG.js";const k=y({name:"Contrasts",components:{},props:{color:{type:String,required:!1,default:"#F0FFF0"}},setup(o){const{getColors:i}=u(),d=b(()=>i(o.color));return{describeColor:C=>{const e=new _(C);return{h:e.hue().toFixed(2),s:e.saturationv().toFixed(2),b:e.value().toFixed(2),d:e.isDark()}},colors:d}}}),R={style:{"font-weight":"bold"}},B={style:{"font-weight":"bold"}},$={style:{"font-weight":"bold"}},D={style:{"font-weight":"bold"}},N={style:{"font-weight":"bold"}},P={style:{"font-weight":"bold"}},V={style:{"font-weight":"bold"}},q={style:{"font-weight":"bold"}};function x(o,i,d,w,C,e){return S(),F(g,{class:"mb-12"},{default:r(()=>[a(l,{align:"center-center",style:n({backgroundColor:o.colors.light,color:o.colors.lightContrast,height:"100px"})},{default:r(()=>[t("div",R," Light "+s(o.colors.light),1),t("div",B,s(o.colors.lightContrast),1)]),_:1},8,["style"]),a(l,{align:"center-center",style:n({backgroundColor:o.colors.soft,color:o.colors.softContrast,height:"100px"})},{default:r(()=>[t("div",$," Soft "+s(o.colors.soft),1),t("div",D,s(o.colors.softContrast),1)]),_:1},8,["style"]),a(l,{align:"center-center",style:n({backgroundColor:o.colors.base,color:o.colors.baseContrast,height:"100px"})},{default:r(()=>[t("div",N," Base "+s(o.colors.base),1),t("div",P,s(o.colors.baseContrast),1)]),_:1},8,["style"]),a(l,{align:"center-center",style:n({backgroundColor:o.colors.dark,color:o.colors.darkContrast,height:"100px"})},{default:r(()=>[t("div",V," Dark "+s(o.colors.dark),1),t("div",q,s(o.colors.darkContrast),1)]),_:1},8,["style"])]),_:1})}const m=v(k,[["render",x]]),A={title:"Shared/Components/Global/Contrasts",component:m,tags:["autodocs"],argTypes:{}},c={render:()=>({components:{FSRow:g,FSCol:l,Contrasts:m},setup(){return{allColors:u().getBasePaletteColors()}},template:`
      <div style="max-width: 100vw; overflow-x: auto;">
        Colors : 
        <FSRow v-for="colorRow in allColors" :wrap="false">
          <FSCol v-for="color in colorRow">
            <Contrasts :color="color" />
          </FSCol>
        </FSRow>
      </div>
    `})},H=["BaseColors"];var p,f,h;c.parameters={...c.parameters,docs:{...(p=c.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => ({
    components: { FSRow, FSCol, Contrasts },
    setup() {
      const allColors = useColors().getBasePaletteColors();
      return { allColors };
    },
    template: \`
      <div style="max-width: 100vw; overflow-x: auto;">
        Colors : 
        <FSRow v-for="colorRow in allColors" :wrap="false">
          <FSCol v-for="color in colorRow">
            <Contrasts :color="color" />
          </FSCol>
        </FSRow>
      </div>
    \`
  })
}`,...(h=(f=c.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};export{c as BaseColors,H as __namedExportsOrder,A as default};
