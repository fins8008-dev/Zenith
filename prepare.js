const fs=require('fs');fs.mkdirSync('www/vendor',{recursive:true});
fs.copyFileSync('node_modules/three/build/three.min.js','www/vendor/three.min.js');
fs.copyFileSync('node_modules/three/examples/js/controls/OrbitControls.js','www/vendor/OrbitControls.js');
console.log('Three.js copiado a www/vendor');
