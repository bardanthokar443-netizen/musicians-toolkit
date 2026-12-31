export const NOTES=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
export const CHORDS={'Major':[0,4,7],'Minor':[0,3,7],'Diminished':[0,3,6],'Augmented':[0,4,8],'Sus2':[0,2,7],'Sus4':[0,5,7],'Major 7':[0,4,7,11],'Minor 7':[0,3,7,10],'Dominant 7':[0,4,7,10],'Half-diminished 7':[0,3,6,10],'Diminished 7':[0,3,6,9],'Major 9':[0,4,7,11,14],'Minor 9':[0,3,7,10,14],'Dominant 9':[0,4,7,10,14],'Add9':[0,4,7,14],'Dominant 13':[0,4,7,10,14,21]};
export const SCALES={'Ionian / Major':[0,2,4,5,7,9,11],'Dorian':[0,2,3,5,7,9,10],'Phrygian':[0,1,3,5,7,8,10],'Lydian':[0,2,4,6,7,9,11],'Mixolydian':[0,2,4,5,7,9,10],'Aeolian / Natural minor':[0,2,3,5,7,8,10],'Locrian':[0,1,3,5,6,8,10],'Harmonic minor':[0,2,3,5,7,8,11],'Melodic minor (ascending)':[0,2,3,5,7,9,11],'Major pentatonic':[0,2,4,7,9],'Minor pentatonic':[0,3,5,7,10],'Blues':[0,3,5,6,7,10],'Chromatic':[0,1,2,3,4,5,6,7,8,9,10,11]};
export const mod=n=>((n%12)+12)%12;
export const midiHz=(n,a=440)=>a*2**((n-69)/12);
export const midiName=n=>NOTES[mod(n)]+(Math.floor(n/12)-1);
export const hzMidi=(frequency,a=440)=>69+12*Math.log2(frequency/a);
export const delayMs=(bpm,mult=1)=>60000/bpm*mult;
export const gainDb=(ratio,power=false)=>(power?10:20)*Math.log10(ratio);
export const dbRatio=(db,power=false)=>10**(db/(power?10:20));
export function chordMidi(root,type,inversion=0){let arr=CHORDS[type].map(n=>60+root+n);for(let i=0;i<inversion%arr.length;i++){let n=arr.shift()+12;while(n<arr.at(-1))n+=12;arr.push(n);}return arr}
export function scaleMidi(root,type){return SCALES[type].map(n=>60+root+n)}
export function diatonic(root,minor=false,seventh=false){let s=SCALES[minor?'Aeolian / Natural minor':'Ionian / Major'];return s.map((n,i)=>{let intervals=[0,2,4,...(seventh?[6]:[])].map(d=>s[(i+d)%7]+12*Math.floor((i+d)/7)-n);let suffix=intervals[1]===3?(intervals[2]===6?(seventh?'ø7':'dim'):(seventh?'m7':'m')):(seventh?(intervals[3]===11?'maj7':'7'):'');return{root:mod(root+n),name:NOTES[mod(root+n)]+suffix,midi:intervals.map(x=>60+mod(root+n)+x)}})}
