/* Kill-switch : l'ancien jeu était servi à la racine avec un service worker.
   Ce fichier supprime ce worker et son cache chez les visiteurs de retour.
   Le vrai sw.js du jeu doit être placé dans interactif/. */
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil((async function(){
  var k=await caches.keys();await Promise.all(k.map(function(x){return caches.delete(x);}));
  await self.registration.unregister();
  var cl=await self.clients.matchAll({type:"window"});cl.forEach(function(c){c.navigate(c.url);});
})());});
