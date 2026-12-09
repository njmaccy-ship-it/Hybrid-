import {mkdir,copyFile} from "node:fs/promises";
import {fileURLToPath} from "node:url";
import {dirname,resolve} from "node:path";
const native=dirname(fileURLToPath(import.meta.url));
const dest=resolve(native,"www");
await mkdir(dest,{recursive:true});
for(const file of ["index.html","manifest.webmanifest","icon-192.png","icon-512.png","sw.js"]) {
 await copyFile(resolve(native,"..",file),resolve(dest,file));
}
console.log("HYBRID web bundle prepared locally; no personal backups copied.");
