import "./../box2d.wasm.js";
import "./c3runtime.js";
import "./objRefTable.js";

// Report actual gameplay layouts from both worker and main-thread exports.
runOnStartup(runtime=>{
 const channel=new BroadcastChannel("portfolio-fremandi-layout");
 runtime.addEventListener("afteranylayoutstart",()=>channel.postMessage(runtime.layout.name));
});
