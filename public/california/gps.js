/* Opt-in, foreground-only device geolocation. No coordinate persistence or upload. */
(function(global){
'use strict';
function init({geo,map,toggle,follow,locate,status,secure=true,doc=global.document}){
let active=false,following=true,last=null,watch=null,generation=0;
function display(message){status.textContent=message;toggle.textContent=active?'GPS: ON':'GPS: OFF';toggle.setAttribute('aria-pressed',String(active));follow.textContent=following?'Follow: ON':'Follow: OFF';follow.setAttribute('aria-pressed',String(following));follow.disabled=!active;locate.disabled=!active||!last}
function clearWatch(){if(watch!==null){geo.clearWatch(watch);watch=null}}
function stop(message='GPS off · location hidden'){generation++;clearWatch();active=false;last=null;following=true;map.clearGPS();display(message)}
function center(){if(last)map.centerGPS(last)}
function receive(p,token){if(!active||token!==generation)return;const c=p.coords;if(!Number.isFinite(c.latitude)||!Number.isFinite(c.longitude)||Math.abs(c.latitude)>90||Math.abs(c.longitude)>180)return;last={lat:c.latitude,lng:c.longitude,accuracy:Number.isFinite(c.accuracy)?Math.max(0,c.accuracy):null};map.setGPS(last);if(following)center();display('GPS active · accuracy '+(last.accuracy===null?'unknown':'± '+Math.round(last.accuracy)+' m')+' · '+new Date(p.timestamp||Date.now()).toLocaleTimeString())}
function fail(e,token){if(!active||token!==generation)return;if(e.code===1){stop('GPS permission denied · allow location in Chrome site settings');return}display(e.code===3?'GPS signal timed out · still trying':'GPS position unavailable · still trying')}
function start(){if(active)return;if(!secure||!geo){display('GPS requires HTTPS and browser location support');return}active=true;following=true;last=null;display('GPS on · waiting for location permission / signal');const token=++generation;try{const id=geo.watchPosition(p=>receive(p,token),e=>fail(e,token),{enableHighAccuracy:true,timeout:20000,maximumAge:3000});if(active&&token===generation)watch=id;else geo.clearWatch(id)}catch(e){stop('GPS unavailable · '+String(e.message||e))}}
toggle.onclick=()=>active?stop():start();follow.onclick=()=>{if(!active)return;following=!following;if(following)center();display(following?'GPS active · following location':'GPS active · free map browsing')};locate.onclick=()=>{if(active&&last){following=true;center();display('GPS active · following location')}};map.onUserMove(()=>{if(active&&following){following=false;display('GPS active · follow paused while browsing')}});if(doc)doc.addEventListener('visibilitychange',()=>{if(doc.hidden&&active)stop('GPS off · stopped when dashboard left foreground')});global.addEventListener?.('pagehide',()=>{if(active)stop()});display('GPS off · tap to enable your location');return {start,stop,isActive:()=>active,isFollowing:()=>following}}
global.OSIRISGPS={init};
})(typeof window==='undefined'?globalThis:window);
