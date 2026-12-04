const s=t=>/^on[A-Z]/.test(t),r=t=>Object.fromEntries(Object.entries(t).filter(([e])=>!s(e))),n=t=>Object.fromEntries(Object.entries(t).filter(([e])=>e!=="class"&&e!=="style"));export{n as i,r};
