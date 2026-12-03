// words.js — the vault definitions and the word list Anagram Vault accepts.
// Every vault rack is itself a 7-letter word, so a jackpot word always exists.
// The dictionary is a curated list of common English words; a guess counts only
// when it is in this list AND can be built from the rack's tiles.

export const VAULTS = [
  { name: 'BRONZE', letters: 'SCARLET', target: 60, seconds: 90 },
  { name: 'SILVER', letters: 'PAINTER', target: 80, seconds: 90 },
  { name: 'GOLD', letters: 'GARDENS', target: 100, seconds: 90 },
];

export const WORDS = new Set([
  // formable from SCARLET
  'ace','act','ale','arc','are','art','ate','car','cat','ear','eat','era','lace','last','late','rate','rats','rest','sale','salt','scar','seal','seat','star','tale','tear','teal','cart','care','cars','case','cast','cater','clear','crate','crates','laser','later','least','react','scale','scare','scarlet','secret','trace','alert','alter','cares','carts','earls','laces','rates','scars','seals','slate','stare','steal','tales','tears','acres','crest','rectal','caster','carets','crates','salter','arc','arts','cats','east','eats','eras','lets','race','races','sac','sat','sea','set','tar','tea','tel','scarce',
  // formable from PAINTER
  'air','ant','ape','apt','art','ate','ear','eat','era','nap','net','nip','pan','par','pat','pea','pen','pet','pie','pin','pit','ran','rap','rat','rent','ripe','tape','tarp','tear','tent','tire','trap','trip','paint','painter','repaint','pirate','patine','retain','retina','pertain','pantie','rapine','anteri','train','trape','print','prate','tapir','inapt','apt','part','past','path','pint','pert','pier','pine','pair','pane','pant','pare','pein','tier','tine','anti','ante','apert',
  // formable from GARDENS
  'age','and','are','dag','den','ear','eat','era','gas','rag','ran','red','sad','sag','sea','garden','gardens','danger','dangers','grande','garden','gander','ganders','ranges','grades','angers','snared','drag','darn','dear','drag','earn','edge','gear','grad','gran','nard','near','rage','rand','rang','read','rend','sage','sand','sane','snag','dare','darn','dear','dregs','egad','gade','gane','gars','gnar','nard','nerd','rads','rage','rags','rand','sade','sage','sand','sear','snare','grade','grand','range','anger','dears','drage','egads','gander','garden','snared','danger',
  // general decoys / other common words (not formable from every rack)
  'apple','brave','crane','delta','eagle','flame','grape','house','input','jolly','kite','lemon','mango','night','ocean','piano','queen','river','stone','tiger','umbrella','violet','water','young','zebra','cloud','dream','earth','frost','giant','happy','ivory','jungle','koala','light','music','noble','olive','pearl','quick','roast','solar','tulip','urban','vivid','whale','xenon','yield','zesty','bread','crown','dance','elbow','fable','globe','heart','index','jewel','karma','lunar','magic','north','orbit','plaza','quilt','radar','salsa','tango','ultra','vapor','waltz','yeast','zippy',
]);

// Points for a word of this length (index = length). A 7-letter word also
// earns the jackpot handled in engine.js.
export const LENGTH_POINTS = [0, 0, 0, 10, 20, 35, 55, 80];
