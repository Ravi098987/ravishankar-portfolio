import {build} from "esbuild";
import {readFileSync,writeFileSync} from "node:fs";
const read = file=>readFileSync(file,"utf8");
const result = await build({entryPoints:["motion.js"],bundle:true,minify:true,write:false,format:"iife",legalComments:"inline"});
const motion = result.outputFiles[0].text;
const photo = readFileSync("ravi.jpeg").toString("base64");
const core = read("portfolio.js").replaceAll('src="ravi.jpeg"', 'src="${portraitURL}"');
for (const [page,title] of Object.entries({index:"Java Full Stack Developer",projects:"Projects",experience:"Experience",profile:"Profile"})){
 const scripts = [read("content.js"),'const portraitURL="data:image/jpeg;base64,'+photo+'";',core,
  page==="index"?read("knot.js"):"",motion];
 const code = scripts.join("\n;\n").replace(/<\/script/gi,"<\\/script");
 writeFileSync(page+".html",`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="color-scheme" content="light dark">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ravishankar Singh | ${title}</title>
<style>${read("style.css")}</style></head>
<body data-page="${page}">
<noscript>Enable JavaScript to view this portfolio.</noscript>
<script>
${code}
</script>
</body>
</html>`);
}
