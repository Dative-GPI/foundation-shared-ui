const n=(e,r)=>e==null?!1:typeof e=="object"?Object.values(e).some(t=>n(t,r)):Array.isArray(e)?e.some(t=>n(t,r)):String(e).toLowerCase().includes(r);export{n as c};
