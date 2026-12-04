/* Bangle prototype data. Fake people only. Illustrated avatars. */
const TL = ['Within 1 year','1–3 years','3–5 years','Someday','No rush'];
const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const LOVE = ['Words of affirmation','Physical touch','Quality time','Gifts','Acts of service','Emotional connection'];
const KIDS = ['No kids and want them',"No kids and don't want them",'No kids and open to it','Have kids and want more','Have kids and done','Have kids and open to more'];
const lc = s => s.charAt(0).toLowerCase()+s.slice(1);

/* Field list = master-list-v2 section 16 (locked). sec = section. t='text' means free text. multi = multi pick on a profile. */
const FIELDS = [
 // Basics
 {k:'height',sec:'basics',label:'Height',opts:['Under 5\'4"','5\'4" to 5\'8"','5\'8" to 6\'0"','Over 6\'0"']},
 {k:'body',sec:'basics',label:'Body type',opts:['Slim','Athletic','Average','Curvy','Muscular','A few extra pounds'],chip:v=>'Body: '+v},
 {k:'eyes',sec:'basics',label:'Eye color',opts:['Brown','Blue','Green','Hazel','Gray'],chip:v=>v+' eyes'},
 {k:'hair',sec:'basics',label:'Hair color',opts:['Black','Brown','Blonde','Red','Gray','Other'],chip:v=>v+' hair'},
 {k:'tattoos',sec:'basics',label:'Tattoos',opts:['None','A few','Lots'],chip:v=>v==='None'?'No tattoos':v+' tattoos'},
 {k:'zodiac',sec:'basics',label:'Zodiac',opts:SIGNS,chip:v=>v},
 {k:'job',sec:'basics',label:'Job',t:'text',ph:'What you do',chip:v=>v},
 {k:'school',sec:'basics',label:'School (current)',t:'text',ph:'Only if you are studying'},
 {k:'hometown',sec:'basics',label:'Hometown',t:'text',ph:'Where you grew up',chip:v=>'From '+v},
 // Relationship
 {k:'status',sec:'relationship',label:'Status',opts:['Single','Separated','Divorced','Widowed','In an open relationship','In an open marriage'],chip:v=>v},
 {k:'looking',sec:'relationship',label:'Looking for',opts:['Long-term','Long-term, open to short','Short-term','Casual','No strings attached','Non-monogamy','New friends','Still figuring it out'],chip:v=>'Looking for '+lc(v)},
 {k:'loveGive',sec:'relationship',label:'How I love',opts:LOVE,multi:true,chip:v=>'Shows love with '+lc(v)},
 {k:'loveGet',sec:'relationship',label:'How I like to be loved',opts:LOVE,multi:true,chip:v=>'Feels loved by '+lc(v)},
 {k:'marriage',sec:'relationship',label:'Marriage',opts:['Interested','Not interested','Unsure'],chip:v=>({Interested:'Interested in marriage','Not interested':'Not interested in marriage',Unsure:'Unsure about marriage'})[v]},
 {k:'marriageTl',sec:'relationship',label:'Marriage timeline',opts:TL,showIf:p=>p.marriage==='Interested',chip:v=>({'Within 1 year':'Wants to marry within 1 year','1–3 years':'Wants to marry in 1–3 years','3–5 years':'Wants to marry in 3–5 years',Someday:'Wants to marry someday','No rush':'Wants to marry, no rush'})[v]},
 {k:'past',sec:'relationship',label:'Past relationships',opts:['Never been in one','Just one','A few','A lot'],chip:v=>({'Never been in one':'Never been in a relationship','Just one':'One past relationship','A few':'A few past relationships','A lot':'A lot of past relationships'})[v]},
 {k:'style',sec:'relationship',label:'Dating style',opts:['Take it slow','Go with the flow','Know what I want fast'],chip:v=>'Dating style: '+lc(v)},
 {k:'relocate',sec:'relationship',label:'Would relocate',opts:['Yes','Maybe','No',"Can't"],chip:v=>({Yes:'Open to relocating',Maybe:'Maybe open to relocating',No:'Prefers not to relocate',"Can't":"Can't relocate"})[v]},
 {k:'longDistance',sec:'relationship',label:'Long distance',opts:['Open to it','Not open'],chip:v=>v==='Not open'?'Not open to long distance':'Open to long distance'},
 // Lifestyle
 {k:'drinking',sec:'lifestyle',label:'Drinking',opts:['Never','Socially','Often','Sober'],chip:v=>({Never:'Never drinks',Socially:'Drinks socially',Often:'Drinks often',Sober:'Sober'})[v]},
 {k:'smoking',sec:'lifestyle',label:'Smoking',opts:['Never','Socially','Regularly','Trying to quit'],chip:v=>({Never:'Never smokes',Socially:'Smokes socially',Regularly:'Smokes regularly','Trying to quit':'Trying to quit smoking'})[v]},
 {k:'marijuana',sec:'lifestyle',label:'Marijuana',opts:['Never','Socially','Regularly','Trying to quit'],chip:v=>'Marijuana: '+lc(v)},
 {k:'vaping',sec:'lifestyle',label:'Vaping',opts:['Never','Socially','Regularly','Trying to quit'],chip:v=>'Vaping: '+lc(v)},
 {k:'drugs',sec:'lifestyle',label:'Other drugs',opts:['Never','Sometimes','Yes'],chip:v=>'Other drugs: '+lc(v)},
 {k:'workout',sec:'lifestyle',label:'Workout',opts:['Never','Sometimes','Often','Every day'],chip:v=>'Works out: '+lc(v)},
 {k:'diet',sec:'lifestyle',label:'Diet',opts:['No restrictions','Vegetarian','Vegan','Pescatarian','Halal','Kosher','Keto','Other'],chip:v=>'Diet: '+lc(v)},
 {k:'sleep',sec:'lifestyle',label:'Sleep',opts:['Early bird','Night owl','It depends'],chip:v=>v},
 {k:'social',sec:'lifestyle',label:'Social energy',opts:['Introvert','Extrovert','Bit of both'],chip:v=>v==='Bit of both'?'Bit introvert, bit extrovert':v},
 {k:'weekends',sec:'lifestyle',label:'Weekends',opts:['Out and about','Home and chill','A mix'],chip:v=>'Weekends: '+lc(v)},
 {k:'travel',sec:'lifestyle',label:'Travel',opts:['Rarely','A few trips a year','Always on the go'],chip:v=>'Travel: '+lc(v)},
 {k:'cooking',sec:'lifestyle',label:'Cooking',opts:["Don't cook",'Can get by','Love to cook'],chip:v=>'Cooking: '+lc(v)},
 {k:'phone',sec:'lifestyle',label:'Phone habits',opts:['Always on it','Check it sometimes','Barely touch it'],chip:v=>'Phone: '+lc(v)},
 {k:'workSchedule',sec:'lifestyle',label:'Work schedule',opts:['9 to 5','Shift work','Nights','It varies'],chip:v=>({'9 to 5':'Works 9 to 5','Shift work':'Works shift work',Nights:'Works nights','It varies':'Work schedule varies'})[v]},
 {k:'money',sec:'lifestyle',label:'Money style',opts:['Saver','Balanced','Spender'],chip:v=>v+' with money'},
 // Family
 {k:'kids',sec:'family',label:'Kids',opts:KIDS,chip:v=>v},
 {k:'living',sec:'family',label:'Living situation',opts:['Alone','With roommates','With parents or relatives','With my kids full-time','With my kids part-time'],chip:v=>v==='Alone'?'Lives alone':'Lives '+lc(v)},
 {k:'pets',sec:'family',label:'Pets',opts:['Dog','Cat','Other','None'],chip:v=>v==='None'?'No pets':'Has a '+(v==='Other'?'pet':lc(v))},
 {k:'petAllergy',sec:'family',label:'Pet allergies',opts:['Yes','No'],chip:v=>v==='Yes'?'Allergic to pets':'No pet allergies'},
 {k:'closeness',sec:'family',label:'Family closeness',opts:['Very','Somewhat','Not close'],chip:v=>v==='Not close'?'Not close with family':v+' close with family'},
 {k:'siblings',sec:'family',label:'Siblings',opts:['Only child','Oldest','Middle','Youngest','Twin'],chip:v=>v==='Only child'?v:v==='Twin'?'A twin':v+' sibling'},
 {k:'caregiver',sec:'family',label:'Caregiver',opts:['Caring for a parent','Caring for another family member','Helping out sometimes'],chip:v=>v},
 {k:'babyTl',sec:'family',label:'Baby timeline',opts:TL,showIf:p=>['No kids and want them','No kids and open to it','Have kids and want more','Have kids and open to more'].includes(p.kids),chip:v=>({'Within 1 year':'Baby within 1 year','1–3 years':'Baby in 1–3 years','3–5 years':'Baby in 3–5 years',Someday:'Baby someday','No rush':'Baby, no rush'})[v]},
 // Background
 {k:'education',sec:'background',label:'Education (highest)',opts:['High school','Trade school','Some college',"Associate's degree","Bachelor's degree","Master's degree",'Doctorate'],chip:v=>v},
 {k:'languages',sec:'background',label:'Languages',opts:['English','Spanish','Arabic','French','Hindi','Mandarin','Japanese','Polish','Other'],multi:true,chip:v=>'Speaks '+v},
 {k:'ethnicity',sec:'background',label:'Ethnicity',opts:['Black','East Asian','Hispanic or Latino','Middle Eastern','South Asian','White','Mixed','Other'],multi:true,chip:v=>v},
 {k:'religion',sec:'background',label:'Religion',opts:['Christian (general)','Catholic','Baptist','Methodist','Pentecostal','Non-denominational','Orthodox','Lutheran','Presbyterian','Apostolic',"Jehovah's Witness",'Latter-day Saint','Muslim','Jewish','Hindu','Buddhist','Sikh','Spiritual','Agnostic','Atheist','Other'],chip:v=>v},
 {k:'howReligious',sec:'background',label:'How religious',opts:['Very','Somewhat','Not really'],chip:v=>v==='Not really'?'Not really religious':v+' religious'},
 {k:'politics',sec:'background',label:'Politics',opts:['Liberal','Moderate','Conservative','Not political','Other'],chip:v=>'Politics: '+lc(v)},
];
const FBY = Object.fromEntries(FIELDS.map(f=>[f.k,f]));
const SECTIONS = [
 {k:'basics',label:'Basics',sub:'Name, height, job, hometown',icon:'person'},
 {k:'relationship',label:'Relationship',sub:'Looking for, marriage, relocate',icon:'heart'},
 {k:'lifestyle',label:'Lifestyle',sub:'Drinking, smoking, money style',icon:'sun'},
 {k:'family',sec:'family',label:'Family',sub:'Kids, living situation, timeline',icon:'home'},
 {k:'background',label:'Background',sub:'Religion, politics, education',icon:'globe'},
 {k:'interests',label:'Interests',sub:'Your Top 10 and more',icon:'star'},
 {k:'addons',label:'Add-ons',sub:'Prompts, flags, 5-year plan',icon:'plus'},
];
/* Filterable rows: top rows in the locked-design order, then the rest. */
const FILTER_TOP = ['height','body','looking','marriage','marriageTl','relocate','longDistance','kids','babyTl','money','workSchedule','education','smoking','drinking'];
const FILTER_ALL = [...FILTER_TOP, ...FIELDS.filter(f=>!f.t && !FILTER_TOP.includes(f.k)).map(f=>f.k)];

/* A trimmed set of the 782 interest tags (profile/interest-tags-v1.md), grouped. */
const TAGS = {
 'Food & Drink':['Tacos','Pancakes','Coffee','BBQ','Pizza','Ramen','Brunch','Craft Beer','Baking','Wine Tasting'],
 'Outdoors & Adventure':['Hiking','Camping','Fishing','Kayaking','Road Trips','Gardening','Stargazing','Biking'],
 'Fitness & Sports':['Weightlifting','Running','Yoga','Pickleball','Basketball','Detroit Lions','Pistons','Boxing','Soccer'],
 'Music & Nights Out':['Vinyl','Karaoke','Live Music','Techno','Jazz','Hip-Hop','Concerts','Dancing'],
 'Movies, Books & Games':['Horror Movies','Sci-Fi','Rom-Coms','Documentaries','Podcasts','Board Games','Video Games','Reading'],
 'Home & Hobbies':['Dog Mom','Dog Dad','Cat Person','Thrifting','Woodworking','DIY','Photography','Painting'],
 'Causes & Community':['Volunteering','Mentoring','Animal Rescue','Local Business'],
};
const ALL_TAGS = Object.values(TAGS).flat();

const PROMPTS = ['My ideal Sunday','A perfect first date','I geek out about','Two truths and a lie','The way to my heart','Together we could'];

const OPT_COUNT = {};
/* People. gender: woman/man. tier: free/verified/violet/gold/holo. */
const PEOPLE = [
 {id:'maya',no:3,name:'Maya',age:29,nick:'May',gender:'woman',dist:2,city:'Detroit',tier:'violet',verified:true,reply:true,online:true,likesYou:true,
  bio:'Dog mom, vinyl collector, and a very good tour guide for Detroit tacos.',interests:['Hiking','Vinyl','Dog Mom','Tacos','Coffee'],
  job:'UX designer',
  f:{height:'5\'4" to 5\'8"',body:'Athletic',looking:'Long-term',marriage:'Interested',marriageTl:'1–3 years',relocate:'Maybe',longDistance:'Not open',kids:'No kids and want them',babyTl:'1–3 years',money:'Spender',workSchedule:'9 to 5',education:"Bachelor's degree",smoking:'Never',drinking:'Socially',religion:'Spiritual',politics:'Liberal',hair:'Brown',eyes:'Brown',pets:'Dog'},
  prompts:[['My ideal Sunday','Farmers market, a long dog walk, then a record on the turntable.'],['A perfect first date','Tacos somewhere loud, then ice cream somewhere quiet.']],
  plan:'A home with a yard, a dog or two, and someone who laughs at my puns.',green:['Kind to waiters','Good listener','Texts back'],red:['Rude to staff','Never plans','Always late'],
  friends:[{n:'Chloe R.',v:true,t:'Maya is the friend who remembers your coffee order and your mom\'s birthday.'}]},
 {id:'jess',no:5,name:'Jess',age:27,nick:'',gender:'woman',dist:6,city:'Ferndale',tier:'violet',verified:true,reply:true,online:false,likesYou:true,
  bio:'Nurse by day, bad karaoke by night. Looking for a partner in crime.',interests:['Karaoke','Concerts','Brunch','Running'],job:'Nurse',
  f:{height:'Under 5\'4"',body:'Slim',looking:'Long-term, open to short',marriage:'Unsure',relocate:'Yes',longDistance:'Open to it',kids:'No kids and open to it',money:'Balanced',workSchedule:'Shift work',education:"Bachelor's degree",smoking:'Never',drinking:'Socially',politics:'Moderate'},
  prompts:[['I geek out about','True crime podcasts and the perfect iced latte.']],plan:'Travel a lot, then settle somewhere with good brunch.',green:['Funny','Honest'],red:['Flaky'],friends:[]},
 {id:'priya',no:11,name:'Priya',age:31,nick:'',gender:'woman',dist:8,city:'Royal Oak',tier:'verified',verified:true,reply:true,online:true,likesYou:true,standout:'4am shift photo made me laugh. Coffee that isn\'t from a vending machine?',
  bio:'ER doc who cooks way too much food for one person.',interests:['Cooking','Podcasts','Yoga','Hiking'],job:'Emergency physician',
  f:{height:'5\'4" to 5\'8"',body:'Average',looking:'Long-term',marriage:'Interested',marriageTl:'3–5 years',relocate:'Maybe',longDistance:'Not open',kids:'Have kids and want more',babyTl:'1–3 years',money:'Spender',workSchedule:'Shift work',education:'Doctorate',smoking:'Never',drinking:'Never',religion:'Hindu',howReligious:'Somewhat',politics:'Liberal'},
  prompts:[['The way to my heart','Bring snacks to the night shift. Instant yes.']],plan:'A busy kitchen, a full table, and weekends off.',green:['Early riser','Loves to cook','Kind'],red:['Smokers'],friends:[]},
 {id:'dana',no:8,name:'Dana',age:30,nick:'',gender:'woman',dist:4,city:'Detroit',tier:'verified',verified:true,reply:true,online:true,likesYou:true,
  bio:'Teacher, plant person, and a very competitive board game player.',interests:['Board Games','Gardening','Thrifting','Dancing'],job:'High school teacher',
  f:{height:'5\'4" to 5\'8"',body:'Curvy',looking:'Long-term',marriage:'Interested',marriageTl:'1–3 years',relocate:'No',longDistance:'Not open',kids:'No kids and want them',babyTl:'Someday',money:'Saver',workSchedule:'9 to 5',education:"Master's degree",smoking:'Never',drinking:'Socially',religion:'Baptist',howReligious:'Somewhat',politics:'Moderate'},
  prompts:[['Together we could','Win every game night and still be friends after.']],plan:'Teach, garden, and raise a couple of kids a few blocks from my mom.',green:['Patient','Loyal','Funny'],red:['Gamers who rage'],friends:[]},
 {id:'hannah',no:52,name:'Hannah',age:33,nick:'',gender:'woman',dist:12,city:'Ann Arbor',tier:'free',verified:false,reply:false,online:false,likesYou:false,
  bio:'Grad student, amateur baker, always has a book in her bag.',interests:['Baking','Reading','Camping'],job:'Researcher',
  f:{height:'5\'8" to 6\'0"',body:'Average',looking:'Long-term',marriage:'Unsure',relocate:'Yes',longDistance:'Open to it',kids:'No kids and open to it',money:'Balanced',workSchedule:'It varies',education:"Master's degree",smoking:'Socially',drinking:'Socially',politics:'Liberal'},
  prompts:[['I geek out about','Sourdough starters. I have named mine.']],plan:'Finish my degree, open a tiny bakery.',green:['Curious'],red:['Cruel humor'],friends:[]},
 {id:'rhea',no:22,name:'Rhea',age:35,nick:'',gender:'woman',dist:19,city:'Troy',tier:'gold',verified:true,reply:true,online:false,likesYou:false,
  bio:'Product manager who runs 10Ks and eats dessert first.',interests:['Running','Pickleball','Coffee','Travel'],job:'Product manager',
  f:{height:'Under 5\'4"',body:'Athletic',looking:'Long-term',marriage:'Interested',marriageTl:'Within 1 year',relocate:'No',longDistance:'Not open',kids:'Have kids and want more',babyTl:'1–3 years',money:'Saver',workSchedule:'9 to 5',education:"Bachelor's degree",smoking:'Never',drinking:'Socially',politics:'Moderate'},
  prompts:[['A perfect first date','A morning walk, good coffee, no phones.']],plan:'Run the Detroit Marathon with someone cheering at the finish.',green:['Punctual','Kind','Active'],red:['Negativity'],friends:[]},
 {id:'nia',no:31,name:'Nia',age:38,nick:'',gender:'woman',dist:22,city:'Dearborn',tier:'verified',verified:true,reply:true,online:true,likesYou:false,
  bio:'Single mom, great cook, always planning the next family trip.',interests:['Road Trips','Cooking','Live Music','Volunteering'],job:'Dental hygienist',
  f:{height:'5\'4" to 5\'8"',body:'Curvy',looking:'Long-term',marriage:'Interested',marriageTl:'Someday',relocate:'No',longDistance:'Not open',kids:'Have kids and open to more',babyTl:'No rush',money:'Spender',workSchedule:'9 to 5',education:'Some college',smoking:'Never',drinking:'Often',politics:'Not political'},
  prompts:[['My ideal Sunday','Pancakes with my kids, long call with my sister, nap.']],plan:'A full house on holidays and someone to share the dishes.',green:['Warm','Dependable'],red:['Judgmental'],friends:[]},
 // Men
 {id:'diego',no:2,name:'Diego',age:32,nick:'',gender:'man',dist:3,city:'Detroit',tier:'gold',verified:true,reply:true,online:true,likesYou:false,
  bio:'First responder. Taco critic. Three doubles, usually.',interests:['Tacos','Basketball','Fishing'],job:'Firefighter',
  f:{height:'5\'8" to 6\'0"',body:'Athletic',looking:'Long-term',marriage:'Interested',marriageTl:'1–3 years',relocate:'Maybe',longDistance:'Not open',kids:'Have kids and want more',babyTl:'1–3 years',money:'Balanced',workSchedule:'Shift work',education:'Trade school',smoking:'Never',drinking:'Socially',politics:'Moderate'},
  prompts:[['A perfect first date','Tacos on a patio. Somewhere public and bright.']],plan:'A house with a porch and a big dinner table.',green:['Loyal','Funny','Reliable'],red:['Flakes'],friends:[]},
 {id:'kenji',no:4,name:'Kenji',age:30,nick:'',gender:'man',dist:5,city:'Detroit',tier:'verified',verified:true,reply:true,online:false,likesYou:true,
  bio:'Paramedic. Climbs rocks, makes ramen, loves a quiet night in.',interests:['Ramen','Climbing','Video Games'],job:'Paramedic',
  f:{height:'5\'4" to 5\'8"',body:'Slim',looking:'Long-term',marriage:'Unsure',relocate:'Yes',longDistance:'Open to it',kids:'No kids and open to it',money:'Saver',workSchedule:'Shift work',education:"Associate's degree",smoking:'Never',drinking:'Socially',politics:'Liberal'},
  prompts:[['I geek out about','Ramen broth. Fourteen hours of simmering.']],plan:'See Japan with someone who likes good noodles.',green:['Curious','Calm'],red:['Rude'],friends:[]},
 {id:'theo',no:15,name:'Theo',age:35,nick:'',gender:'man',dist:7,city:'Ferndale',tier:'verified',verified:true,reply:true,online:true,likesYou:true,standout:'Single dad here too. Pancake Saturdays are non-negotiable. You in?',
  bio:'Single dad, middle-school teacher, pancake enthusiast.',interests:['Pancakes','Board Games','Camping'],job:'Teacher',
  f:{height:'5\'8" to 6\'0"',body:'Average',looking:'Long-term',marriage:'Interested',marriageTl:'1–3 years',relocate:'No',longDistance:'Not open',kids:'Have kids and done',money:'Saver',workSchedule:'9 to 5',education:"Master's degree",smoking:'Never',drinking:'Socially',politics:'Moderate'},
  prompts:[['My ideal Sunday','Pancakes with the kids, then Lego until dinner.']],plan:'A calm home and a partner who likes loud kids.',green:['Patient','Silly'],red:['Cruelty'],friends:[]},
 {id:'leo',no:45,name:'Leo',age:36,nick:'',gender:'man',dist:15,city:'Southfield',tier:'free',verified:false,reply:false,online:false,likesYou:false,
  bio:'Contractor. Weekend griller. Dad jokes included.',interests:['BBQ','Woodworking','Pistons'],job:'Contractor',
  f:{height:'Over 6\'0"',body:'Muscular',looking:'Casual',marriage:'Not interested',relocate:'Maybe',longDistance:'Open to it',kids:'No kids and open to it',money:'Spender',workSchedule:'It varies',education:'High school',smoking:'Socially',drinking:'Often',politics:'Conservative'},
  prompts:[['The way to my heart','Ribs and a slow Saturday.']],plan:'Build a cabin up north.',green:['Easygoing'],red:['Drama'],friends:[]},
 {id:'andre',no:18,name:'Andre',age:31,nick:'',gender:'man',dist:9,city:'Detroit',tier:'holo',verified:true,reply:true,online:true,likesYou:false,
  bio:'Software engineer, gym rat, sneaker nerd with a soft spot for dogs.',interests:['Weightlifting','Sneakers','Dog Dad','Hip-Hop'],job:'Software engineer',
  f:{height:'5\'8" to 6\'0"',body:'Muscular',looking:'Long-term',marriage:'Interested',marriageTl:'3–5 years',relocate:'Yes',longDistance:'Open to it',kids:'No kids and want them',babyTl:'3–5 years',money:'Balanced',workSchedule:'9 to 5',education:"Bachelor's degree",smoking:'Never',drinking:'Socially',politics:'Liberal'},
  prompts:[['I geek out about','Mechanical keyboards and leg day.']],plan:'Buy a house, adopt a second dog.',green:['Driven','Kind'],red:['Lateness'],friends:[]},
];

/* Fill the rest of each person's fields deterministically so profiles look complete (about 1 in 8 left blank). */
(function(){
  const h=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return x>>>0;};
  PEOPLE.forEach(p=>{
    FIELDS.forEach(f=>{
      if(f.t||p.f[f.k]!==undefined) return;
      if(f.showIf) return;
      const r=h(p.id+f.k);
      if(r%8===0) return;
      if(f.multi){p.f[f.k]=[f.opts[r%f.opts.length]];return;}
      p.f[f.k]=f.opts[r%f.opts.length];
    });
    p.f.job=p.job; p.f.hometown=p.f.hometown||p.city;
    // photos: three crops of the same illustrated portrait
    p.photo='img/'+p.id+'.jpg';
  });
})();

const ME_DEFAULT = {
  name:'Marcus',age:33,nick:'Marc',city:'Detroit',no:1,
  photos:['marcus','marcus-b'],
  f:{height:'5\'8" to 6\'0"',body:'Athletic',eyes:'Brown',hair:'Black',tattoos:'None',job:'ER nurse',hometown:'Detroit',
     status:'Single',looking:'Long-term',marriage:'Interested',marriageTl:'1–3 years',relocate:'Yes',longDistance:'Not open',
     drinking:'Socially',smoking:'Never',workout:'Often',diet:'No restrictions',cooking:'Love to cook',workSchedule:'Shift work',money:'Saver',
     kids:'Have kids and want more',babyTl:'1–3 years',living:'With my kids full-time',pets:'Dog',closeness:'Very',
     education:"Bachelor's degree",languages:['English','Spanish'],politics:'Moderate'},
  interests:['Tacos','Pancakes','Karaoke','Basketball','Detroit Lions'],
  bio:'ER nurse. Single dad. Tacos, pancakes, bad puns.',
  plan:'A stable home for my daughter, a partner I can build a life with, and another baby when we\'re ready.',
  prompts:[['My ideal Sunday','Tacos somewhere bright, a long walk, zero alarms.']],
  green:['Shows up on time','Kind to strangers','Tells the truth'],red:['Cruelty','Flakiness'],
  date:'Tacos on a patio, then a walk by the river.',
};

/* Default filters (the locked Verified filters screen). mode: any | pref | deal */
const FILTER_DEFAULT = {
  age:{mode:'deal',min:28,max:38},
  dist:{mode:'pref',max:25},
  interestedIn:{vals:['Women']},
  likely:false, verifiedOnly:false,
  f:{
   height:{mode:'pref',vals:['5\'4" to 5\'8"','5\'8" to 6\'0"']},
   body:{mode:'pref',vals:['Athletic','Average']},
   looking:{mode:'deal',vals:['Long-term']},
   marriage:{mode:'pref',vals:['Interested']},
   marriageTl:{mode:'pref',vals:['Within 1 year','1–3 years']},
   relocate:{mode:'pref',vals:['Yes','Maybe']},
   longDistance:{mode:'deal',vals:['Not open']},
   kids:{mode:'deal',vals:['Have kids and want more','No kids and want them']},
   babyTl:{mode:'pref',vals:['Within 1 year','1–3 years']},
   money:{mode:'pref',vals:['Saver','Balanced']},
   smoking:{mode:'deal',vals:['Never']},
   drinking:{mode:'pref',vals:['Never','Socially']},
  }
};

const TIERS = [
 {k:'free',code:'GA',name:'Free',price:'$0',per:'',img:'img/band-1.png',line:['25 likes a day','basic filters','small ads']},
 {k:'verified',code:'REAL',name:'Verified',price:'$1',per:'one time',img:'img/band-2.png',line:['Unlimited likes','Who liked you','Incognito','Travel']},
 {k:'violet',code:'GUEST LIST',name:'Violet',price:'$9.99',per:'a month',img:'img/band-3.png',line:['No ads','7 opening messages and 2 Standouts a week']},
 {k:'gold',code:'VIP',name:'Gold',price:'$16.99',per:'a month',img:'img/band-4.png',line:['Everything in Guest List','15 openers a week','Spotlights']},
 {k:'holo',code:'ALL ACCESS',name:'Holo',price:'$24.99',per:'a month',img:'img/band-5.png',line:['Everything in VIP','30 openers a week','AI search']},
];
const TIER_RANK = {free:0,verified:1,violet:2,gold:3,holo:4};
const TIER_CHIP = {free:null,verified:'REAL',violet:'GUEST LIST',gold:'VIP',holo:'ALL ACCESS'};

const PACKS = [
 {k:'standouts',name:'Standouts',icon:'star',unit:'Standout',opts:[[3,'$1.99'],[10,'$4.99'],[25,'$9.99']],blurb:'Send a like with a note they will see first.'},
 {k:'boosts',name:'Boosts',icon:'bolt',unit:'Boost',opts:[[1,'$1.99'],[3,'$4.99'],[8,'$9.99']],blurb:'Be one of the first profiles people see for 30 minutes.'},
 {k:'spotlights',name:'Spotlights',icon:'sun',unit:'Spotlight',opts:[[1,'$2.99'],[3,'$6.99'],[6,'$11.99']],blurb:'Top of the stack for 3 hours.'},
 {k:'openers',name:'Opening messages',icon:'chat',unit:'opener',opts:[[5,'$1.99'],[15,'$4.99'],[40,'$9.99']],blurb:'Message someone before you match.'},
];

const ACCENTS = [
 {k:'violet',name:'Electric violet',c:'#6A12F0',d:'#4F0BC4',on:'#fff'},
 {k:'red',name:'Electric red',c:'#FF1733',d:'#C70F26',on:'#fff'},
 {k:'orange',name:'Electric orange',c:'#FF5A00',d:'#C94700',on:'#fff'},
 {k:'blue',name:'Electric blue',c:'#0055FF',d:'#003FC4',on:'#fff'},
 {k:'green',name:'Electric green',c:'#00B844',d:'#008A33',on:'#fff'},
 {k:'pink',name:'Electric pink',c:'#FF1E94',d:'#C7126F',on:'#fff'},
 {k:'yellow',name:'Electric yellow',c:'#FFC400',d:'#D9A300',on:'#181328'},
 {k:'black',name:'Black',c:'#181818',d:'#000000',on:'#fff'},
];

const REPORT_REASONS = ['Sent a nude image','Harassment or rude messages','Fake profile or scam','Asked for money','Under 18','Something else'];

const TIPS = [
 {t:'Lead with a clear solo smile',d:'Put a clear, recent, solo photo of you smiling first. Smiling photos were about 23% more likely to be liked in one big app study.',tag:'Photos'},
 {t:'Show your face',d:'Sunglasses, hats and heavy filters in the first photo tend to hurt. People like to see who they might meet.',tag:'Photos'},
 {t:'Aim for 6 photos',d:'Profiles with 6 photos get nearly twice the likes of profiles with 3. Mix solo shots, a group shot, and you doing something you love.',tag:'Photos'},
 {t:'Show what you love doing',d:'A photo of you hiking, cooking or at a game says more than a mirror selfie. Action shots do well.',tag:'Photos'},
 {t:'Do not leave the bio empty',d:'A blank bio is a known miss. Two or three specific lines beat a long paragraph.',tag:'Bio'},
 {t:'Be specific',d:'"Tacos on Michigan Ave" gives someone something to reply to. "I like food" does not.',tag:'Bio'},
 {t:'Check your spelling',d:'More than 75% of people in one dating survey said spelling mistakes make them less likely to reply.',tag:'Bio'},
];
