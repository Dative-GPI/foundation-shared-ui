import{B as r,ac as p,r as s,w as u,s as y}from"./iframe-CZvzSczF.js";import{v as m}from"./cssVars-BWJ7ORRt.js";import"./preload-helper-Dp1pzeXC.js";y();const{expect:t,fn:v}=__STORYBOOK_MODULE_TEST__,w={title:"Tests/Directives/CssVars",tags:["!dev","!autodocs","!manifest"]},x=p({props:{onRender:{type:Function,required:!0}},setup(a){const e=s(0),o=s("Box");return()=>(a.onRender(),r("div",[r("button",{onClick:()=>e.value+=10},"Move"),r("button",{onClick:()=>o.value="Renamed box"},"Rename"),u(r("div",{"data-testid":"moved-box",style:"width: 64px"},o.value),[[m,()=>({"--position":`${e.value}px`,"--hidden":e.value>0?null:"1"})]])]))}}),i={args:{onRender:v()},render:a=>r(x,{onRender:a.onRender}),play:async({args:a,canvas:e,userEvent:o})=>{const n=e.getByTestId("moved-box");await t(n.style.getPropertyValue("--position")).toBe("0px"),await t(n.style.getPropertyValue("--hidden")).toBe("1"),await t(a.onRender).toHaveBeenCalledTimes(1),await o.click(e.getByRole("button",{name:"Move"})),await o.click(e.getByRole("button",{name:"Move"})),await o.click(e.getByRole("button",{name:"Move"})),await t(n.style.getPropertyValue("--position")).toBe("30px"),await t(n.style.getPropertyValue("--hidden")).toBe(""),await t(a.onRender).toHaveBeenCalledTimes(1),await o.click(e.getByRole("button",{name:"Rename"})),await t(e.getByText("Renamed box")).toBeVisible(),await t(a.onRender).toHaveBeenCalledTimes(2),await t(n.style.getPropertyValue("--position")).toBe("30px")}},b=["NoRender"];var l,d,c;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: { onRender: fn() },
  render: (args) => h(Moved, { onRender: args.onRender }),
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByTestId("moved-box");
    await expect(box.style.getPropertyValue("--position")).toBe("0px");
    await expect(box.style.getPropertyValue("--hidden")).toBe("1");
    await expect(args.onRender).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await userEvent.click(canvas.getByRole("button", { name: "Move" }));
    await expect(box.style.getPropertyValue("--position")).toBe("30px");
    // \`null\` retire la variable.
    await expect(box.style.getPropertyValue("--hidden")).toBe("");
    await expect(args.onRender).toHaveBeenCalledTimes(1);

    // Un autre rendu, qui réécrit le style en chaîne, garde les variables.
    await userEvent.click(canvas.getByRole("button", { name: "Rename" }));
    await expect(canvas.getByText("Renamed box")).toBeVisible();
    await expect(args.onRender).toHaveBeenCalledTimes(2);
    await expect(box.style.getPropertyValue("--position")).toBe("30px");
  }
}`,...(c=(d=i.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};export{i as NoRender,b as __namedExportsOrder,w as default};
