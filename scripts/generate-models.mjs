import fs from 'node:fs';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { createCharacter } from '../src/game/characters.ts';
class FileReader { readAsArrayBuffer(blob){blob.arrayBuffer().then(data=>{this.result=data;this.onloadend?.();});} readAsDataURL(blob){blob.arrayBuffer().then(data=>{this.result='data:'+blob.type+';base64,'+Buffer.from(data).toString('base64');this.onloadend?.();});} }
globalThis.FileReader=FileReader;
fs.mkdirSync('public/models',{recursive:true});
for(const gender of ['male','female']){const rig=createCharacter('#36a99b',gender==='female',1);const data=await new GLTFExporter().parseAsync(rig.group,{binary:true});fs.writeFileSync(`public/models/sahabat-${gender}.glb`,Buffer.from(data));console.log(`Generated ${gender} GLB rig`);}
