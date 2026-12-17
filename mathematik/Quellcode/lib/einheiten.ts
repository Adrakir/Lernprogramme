// Integer factors use millimetres, milligrams, seconds and cents.
const definitions:[string,string,number,string][]=[
 ['km','Länge',1000000,'Kilometer Kilometern'],['m','Länge',1000,'Meter Metern'],
 ['dm','Länge',100,'Dezimeter Dezimetern'],['cm','Länge',10,'Zentimeter Zentimetern'],
 ['mm','Länge',1,'Millimeter Millimetern'],['t','Gewicht',1000000000,'Tonne Tonnen'],
 ['kg','Gewicht',1000000,'Kilogramm Kilo'],['g','Gewicht',1000,'Gramm'],
 ['mg','Gewicht',1,'Milligramm'],['d','Zeit',86400,'Tag Tage Tagen'],
 ['h','Zeit',3600,'Stunde Stunden Std'],['min','Zeit',60,'Minute Minuten'],
 ['s','Zeit',1,'Sekunde Sekunden Sek'],['€','Geld',100,'Euro EUR'],
 ['ct','Geld',1,'Cent Cents'],['Stücke','Anzahl',1,'Stück'],['Beutel','Beutel',1,'Beutel']
];
const aliases=new Map<string,{key:string;kind:string;factor:number}>();
for(const [key,kind,factor,names] of definitions){
 for(const name of [key,...names.split(' ')])aliases.set(name.toLowerCase(),{key,kind,factor})
}
export function lookupUnit(raw:string){
 return aliases.get(raw.trim().toLowerCase().replace(/\.$/,''))
}
export function splitUnit(raw:string,target:string){
 const text=raw.trim(),m=text.match(/^(.+?\d|\d)\s*([a-zäöüß€]+\.?)(\s+pro\s+Kind)?$/i);
 if(!target||!m)return {value:text,wrong:false};
 const unit=lookupUnit(m[2]);
 return {value:m[1].trim(),wrong:unit?.key!==target||!!m[3]&&target!=='€'}
}
export function numberDE(raw:string):number|null{
 const s=raw.trim();
 if(!/^(?:\d+|\d{1,3}(?:[.\u00a0\u202f ]\d{3})+)(?:,\d{1,6})?$/.test(s))return null;
 const n=Number(s.replace(/[.\s]/g,'').replace(',','.'));
 return Number.isFinite(n)&&n<=Number.MAX_SAFE_INTEGER?n:null
}
