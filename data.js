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
 {k:'favorites',label:'My Favorites',sub:'Teams, music, movies, books and more',icon:'fav'},
 {k:'addons',label:'Add-ons',sub:'Prompts, flags, 5-year plan, date ideas',icon:'plus'},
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
  bio:'Contractor. Weekend griller. Dad jokes included.',interests:['BBQ','Woodworking'],job:'Contractor',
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
  interests:['Tacos','Pancakes','Karaoke','Basketball'],
  bio:'ER nurse. Single dad. Tacos, pancakes, bad puns.',
  plan:'A stable home for my daughter, a partner I can build a life with, and another baby when we\'re ready.',
  prompts:[['My ideal Sunday','Tacos somewhere bright, a long walk, zero alarms.']],
  green:['Shows up on time','Kind to strangers','Tells the truth'],red:['Cruelty','Flakiness'],
  date:'Tacos on a patio, then a walk by the river.',
  dateIdeas:['Tacos on a patio, then a walk by the river.','Saturday farmers market with the kids.'],
  favs:{teams:['lions','pistons'],artists:['aretha','stevie','eminem'],songs:['respect','lose'],movies:['getout','coco'],shows:['bear','abbott'],books:['beloved','martian'],games:['stardew','nba2k']},
  causes:['Animal rescue','Youth sports','Local schools'],
  voice:{prompt:'The way to my heart',sec:12},
  poll:{q:'Best Saturday morning?',opts:['Pancakes with the kids','A long run, then coffee','Record store wander']},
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

const FAV_MAX=10;
const FAV_CATS=[
 {k:'teams',label:'My teams',poster:false,items:[
  {id:'lions',name:'Detroit Lions',short:'Lions',img:'img/fav/teams/lions.png'},
  {id:'pistons',name:'Detroit Pistons',short:'Pistons',img:'img/fav/teams/pistons.png'},
  {id:'tigers',name:'Detroit Tigers',short:'Tigers',img:'img/fav/teams/tigers.png'},
  {id:'redwings',name:'Detroit Red Wings',short:'Red Wings',img:'img/fav/teams/redwings.png'},
  {id:'wolverines',name:'Michigan Wolverines',short:'Wolverines',img:'img/fav/teams/wolverines.png'},
  {id:'spartans',name:'Michigan State',short:'Spartans',img:'img/fav/teams/spartans.png'},
  {id:'cityfc',name:'Detroit City FC',short:'City FC',img:'img/fav/teams/cityfc.png'},
  {id:'sky',name:'Chicago Sky',short:'Sky',img:'img/fav/teams/sky.png'},
  {id:'crew',name:'Columbus Crew',short:'Crew',img:'img/fav/teams/crew.png'},
  {id:'loons',name:'Minnesota United',short:'Loons',img:'img/fav/teams/loons.png'},
  {id:'bears',name:'Chicago Bears',short:'Bears',img:'img/fav/teams/bears.png'},
  {id:'cubs',name:'Chicago Cubs',short:'Cubs',img:'img/fav/teams/cubs.png'},
  {id:'bulls',name:'Chicago Bulls',short:'Bulls',img:'img/fav/teams/bulls.png'},
  {id:'packers',name:'Green Bay Packers',short:'Packers',img:'img/fav/teams/packers.png'},
  {id:'cavs',name:'Cleveland Cavaliers',short:'Cavaliers',img:'img/fav/teams/cavs.png'},
  {id:'guardians',name:'Cleveland Guardians',short:'Guardians',img:'img/fav/teams/guardians.png'},
  {id:'leafs',name:'Toronto Maple Leafs',short:'Maple Leafs',img:'img/fav/teams/leafs.png'},
  {id:'raptors',name:'Toronto Raptors',short:'Raptors',img:'img/fav/teams/raptors.png'},
  {id:'yankees',name:'New York Yankees',short:'Yankees',img:'img/fav/teams/yankees.png'},
  {id:'celtics',name:'Boston Celtics',short:'Celtics',img:'img/fav/teams/celtics.png'},
  {id:'lakers',name:'Los Angeles Lakers',short:'Lakers',img:'img/fav/teams/lakers.png'},
  {id:'warriors',name:'Golden State Warriors',short:'Warriors',img:'img/fav/teams/warriors.png'},
  {id:'chiefs',name:'Kansas City Chiefs',short:'Chiefs',img:'img/fav/teams/chiefs.png'},
  {id:'cowboys',name:'Dallas Cowboys',short:'Cowboys',img:'img/fav/teams/cowboys.png'},
  {id:'seahawks',name:'Seattle Seahawks',short:'Seahawks',img:'img/fav/teams/seahawks.png'},
  {id:'braves',name:'Atlanta Braves',short:'Braves',img:'img/fav/teams/braves.png'},
  {id:'blazers',name:'Portland Trail Blazers',short:'Blazers',img:'img/fav/teams/blazers.png'},
  {id:'vikings',name:'Minnesota Vikings',short:'Vikings',img:'img/fav/teams/vikings.png'},
  {id:'bucks',name:'Milwaukee Bucks',short:'Bucks',img:'img/fav/teams/bucks.png'},
  {id:'eagles',name:'Philadelphia Eagles',short:'Eagles',img:'img/fav/teams/eagles.png'},
  {id:'steelers',name:'Pittsburgh Steelers',short:'Steelers',img:'img/fav/teams/steelers.png'},
  {id:'heat',name:'Miami Heat',short:'Heat',img:'img/fav/teams/heat.png'},
 ]},
 {k:'artists',label:'Top artists',poster:false,items:[
  {id:'aretha',name:'Aretha Franklin',img:'img/fav/artists/aretha.png'},
  {id:'stevie',name:'Stevie Wonder',img:'img/fav/artists/stevie.png'},
  {id:'diana',name:'Diana Ross',img:'img/fav/artists/diana.png'},
  {id:'sza',name:'SZA',img:'img/fav/artists/sza.png'},
  {id:'tyler',name:'Tyler, the Creator',img:'img/fav/artists/tyler.png'},
  {id:'smino',name:'Smino',img:'img/fav/artists/smino.png'},
  {id:'fontaines',name:'Fontaines D.C.',img:'img/fav/artists/fontaines.png'},
  {id:'noname',name:'Noname',img:'img/fav/artists/noname.png'},
  {id:'teena',name:'Teena Marie',img:'img/fav/artists/teena.png'},
  {id:'dilla',name:'J Dilla',img:'img/fav/artists/dilla.png'},
  {id:'marvin',name:'Marvin Gaye',img:'img/fav/artists/marvin.png'},
  {id:'smokey',name:'Smokey Robinson',img:'img/fav/artists/smokey.png'},
  {id:'anita',name:'Anita Baker',img:'img/fav/artists/anita.png'},
  {id:'erykah',name:'Erykah Badu',img:'img/fav/artists/erykah.png'},
  {id:'kendrick',name:'Kendrick Lamar',img:'img/fav/artists/kendrick.png'},
  {id:'frank',name:'Frank Ocean',img:'img/fav/artists/frank.png'},
  {id:'lizzo',name:'Lizzo',img:'img/fav/artists/lizzo.png'},
  {id:'hozier',name:'Hozier',img:'img/fav/artists/hozier.png'},
  {id:'mitski',name:'Mitski',img:'img/fav/artists/mitski.png'},
  {id:'phoebe',name:'Phoebe Bridgers',img:'img/fav/artists/phoebe.png'},
  {id:'beyonce',name:'Beyoncé',img:'img/fav/artists/beyonce.png'},
  {id:'prince',name:'Prince',img:'img/fav/artists/prince.png'},
  {id:'eminem',name:'Eminem',img:'img/fav/artists/eminem.png'},
  {id:'meg',name:'Megan Thee Stallion',img:'img/fav/artists/meg.png'},
  {id:'badbunny',name:'Bad Bunny',img:'img/fav/artists/badbunny.png'},
  {id:'weeknd',name:'The Weeknd',img:'img/fav/artists/weeknd.png'},
  {id:'noah',name:'Noah Kahan',img:'img/fav/artists/noah.png'},
  {id:'chappell',name:'Chappell Roan',img:'img/fav/artists/chappell.png'},
  {id:'sabrina',name:'Sabrina Carpenter',img:'img/fav/artists/sabrina.png'},
  {id:'billie',name:'Billie Eilish',img:'img/fav/artists/billie.png'},
  {id:'clairo',name:'Clairo',img:'img/fav/artists/clairo.png'},
  {id:'orion',name:'Orion Sun',img:'img/fav/artists/orion.png'},
 ]},
 {k:'songs',label:'Profile songs',poster:false,items:[
  {id:'respect',name:'Respect',by:'Aretha Franklin',img:'img/fav/songs/respect.png'},
  {id:'superstition',name:'Superstition',by:'Stevie Wonder',img:'img/fav/songs/superstition.png'},
  {id:'ainto',name:'Ain\'t No Mountain',by:'Marvin Gaye',img:'img/fav/songs/ainto.png'},
  {id:'kill',name:'Kill Bill',by:'SZA',img:'img/fav/songs/kill.png'},
  {id:'see',name:'See You Again',by:'Tyler, the Creator',img:'img/fav/songs/see.png'},
  {id:'subway',name:'8500',by:'Smino',img:'img/fav/songs/subway.png'},
  {id:'boys',name:'Boys in the Better Land',by:'Fontaines D.C.',img:'img/fav/songs/boys.png'},
  {id:'rain',name:'Rain',by:'Noname',img:'img/fav/songs/rain.png'},
  {id:'square',name:'Square Biz',by:'Teena Marie',img:'img/fav/songs/square.png'},
  {id:'waves',name:'Waves',by:'J Dilla',img:'img/fav/songs/waves.png'},
  {id:'whatsgoing',name:'What\'s Going On',by:'Marvin Gaye',img:'img/fav/songs/whatsgoing.png'},
  {id:'letsstay',name:'Let\'s Stay Together',by:'Al Green',img:'img/fav/songs/letsstay.png'},
  {id:'september',name:'September',by:'Earth, Wind & Fire',img:'img/fav/songs/september.png'},
  {id:'purple',name:'Purple Rain',by:'Prince',img:'img/fav/songs/purple.png'},
  {id:'crazy',name:'Crazy in Love',by:'Beyoncé',img:'img/fav/songs/crazy.png'},
  {id:'alright',name:'Alright',by:'Kendrick Lamar',img:'img/fav/songs/alright.png'},
  {id:'thinkin',name:'Thinkin Bout You',by:'Frank Ocean',img:'img/fav/songs/thinkin.png'},
  {id:'aboutdamn',name:'About Damn Time',by:'Lizzo',img:'img/fav/songs/aboutdamn.png'},
  {id:'almost',name:'Almost (Sweet Music)',by:'Hozier',img:'img/fav/songs/almost.png'},
  {id:'nobody',name:'Nobody',by:'Mitski',img:'img/fav/songs/nobody.png'},
  {id:'motion',name:'Motion Sickness',by:'Phoebe Bridgers',img:'img/fav/songs/motion.png'},
  {id:'espresso',name:'Espresso',by:'Sabrina Carpenter',img:'img/fav/songs/espresso.png'},
  {id:'goodluck',name:'Good Luck, Babe!',by:'Chappell Roan',img:'img/fav/songs/goodluck.png'},
  {id:'birds',name:'Birds of a Feather',by:'Billie Eilish',img:'img/fav/songs/birds.png'},
  {id:'stick',name:'Stick Season',by:'Noah Kahan',img:'img/fav/songs/stick.png'},
  {id:'humble',name:'HUMBLE.',by:'Kendrick Lamar',img:'img/fav/songs/humble.png'},
  {id:'nights',name:'Nights',by:'Frank Ocean',img:'img/fav/songs/nights.png'},
  {id:'lose',name:'Lose Yourself',by:'Eminem',img:'img/fav/songs/lose.png'},
  {id:'blind',name:'Blind',by:'SZA',img:'img/fav/songs/blind.png'},
  {id:'dtmf',name:'DtMF',by:'Bad Bunny',img:'img/fav/songs/dtmf.png'},
  {id:'golden',name:'Golden',by:'Jill Scott',img:'img/fav/songs/golden.png'},
  {id:'ordinary',name:'Ordinary People',by:'John Legend',img:'img/fav/songs/ordinary.png'},
 ]},
 {k:'movies',label:'Favorite movies',poster:true,items:[
  {id:'moonlight',name:'Moonlight',img:'img/fav/movies/moonlight.png'},
  {id:'parasite',name:'Parasite',img:'img/fav/movies/parasite.png'},
  {id:'getout',name:'Get Out',img:'img/fav/movies/getout.png'},
  {id:'before',name:'Before Sunrise',img:'img/fav/movies/before.png'},
  {id:'spirited',name:'Spirited Away',img:'img/fav/movies/spirited.png'},
  {id:'whiplash',name:'Whiplash',img:'img/fav/movies/whiplash.png'},
  {id:'madmax',name:'Mad Max: Fury Road',img:'img/fav/movies/madmax.png'},
  {id:'coco',name:'Coco',img:'img/fav/movies/coco.png'},
  {id:'ladybird',name:'Lady Bird',img:'img/fav/movies/ladybird.png'},
  {id:'dune',name:'Dune',img:'img/fav/movies/dune.png'},
  {id:'everything',name:'Everything Everywhere All at Once',img:'img/fav/movies/everything.png'},
  {id:'portrait',name:'Portrait of a Lady on Fire',img:'img/fav/movies/portrait.png'},
  {id:'arrival',name:'Arrival',img:'img/fav/movies/arrival.png'},
  {id:'her',name:'Her',img:'img/fav/movies/her.png'},
  {id:'up',name:'Up',img:'img/fav/movies/up.png'},
  {id:'soul',name:'Soul',img:'img/fav/movies/soul.png'},
  {id:'interstellar',name:'Interstellar',img:'img/fav/movies/interstellar.png'},
  {id:'lalaland',name:'La La Land',img:'img/fav/movies/lalaland.png'},
  {id:'knives',name:'Knives Out',img:'img/fav/movies/knives.png'},
  {id:'hidden',name:'Hidden Figures',img:'img/fav/movies/hidden.png'},
  {id:'blackpanther',name:'Black Panther',img:'img/fav/movies/blackpanther.png'},
  {id:'spider',name:'Spider-Man: Across the Spider-Verse',img:'img/fav/movies/spider.png'},
  {id:'pastlives',name:'Past Lives',img:'img/fav/movies/pastlives.png'},
  {id:'anatomy',name:'Anatomy of a Fall',img:'img/fav/movies/anatomy.png'},
  {id:'oppenheimer',name:'Oppenheimer',img:'img/fav/movies/oppenheimer.png'},
  {id:'barbie',name:'Barbie',img:'img/fav/movies/barbie.png'},
  {id:'topgun',name:'Top Gun: Maverick',img:'img/fav/movies/topgun.png'},
  {id:'irongiant',name:'The Iron Giant',img:'img/fav/movies/irongiant.png'},
  {id:'paddington',name:'Paddington 2',img:'img/fav/movies/paddington.png'},
  {id:'budapest',name:'The Grand Budapest Hotel',img:'img/fav/movies/budapest.png'},
  {id:'sunshine',name:'Little Miss Sunshine',img:'img/fav/movies/sunshine.png'},
  {id:'walle',name:'WALL-E',img:'img/fav/movies/walle.png'},
 ]},
 {k:'shows',label:'Shows I\'m watching',poster:true,items:[
  {id:'bear',name:'The Bear',img:'img/fav/shows/bear.png'},
  {id:'abbott',name:'Abbott Elementary',img:'img/fav/shows/abbott.png'},
  {id:'reservation',name:'Reservation Dogs',img:'img/fav/shows/reservation.png'},
  {id:'severance',name:'Severance',img:'img/fav/shows/severance.png'},
  {id:'atl',name:'Atlanta',img:'img/fav/shows/atl.png'},
  {id:'ted',name:'Ted Lasso',img:'img/fav/shows/ted.png'},
  {id:'hacks',name:'Hacks',img:'img/fav/shows/hacks.png'},
  {id:'shogun',name:'Shōgun',img:'img/fav/shows/shogun.png'},
  {id:'beef',name:'Beef',img:'img/fav/shows/beef.png'},
  {id:'wednesday',name:'Wednesday',img:'img/fav/shows/wednesday.png'},
  {id:'succession',name:'Succession',img:'img/fav/shows/succession.png'},
  {id:'slow',name:'Slow Horses',img:'img/fav/shows/slow.png'},
  {id:'only',name:'Only Murders in the Building',img:'img/fav/shows/only.png'},
  {id:'shadows',name:'What We Do in the Shadows',img:'img/fav/shows/shadows.png'},
  {id:'lastofus',name:'The Last of Us',img:'img/fav/shows/lastofus.png'},
  {id:'andor',name:'Andor',img:'img/fav/shows/andor.png'},
  {id:'goodplace',name:'The Good Place',img:'img/fav/shows/goodplace.png'},
  {id:'insecure',name:'Insecure',img:'img/fav/shows/insecure.png'},
  {id:'bridgerton',name:'Bridgerton',img:'img/fav/shows/bridgerton.png'},
  {id:'stranger',name:'Stranger Things',img:'img/fav/shows/stranger.png'},
  {id:'crown',name:'The Crown',img:'img/fav/shows/crown.png'},
  {id:'saul',name:'Better Call Saul',img:'img/fav/shows/saul.png'},
  {id:'wire',name:'The Wire',img:'img/fav/shows/wire.png'},
  {id:'breaking',name:'Breaking Bad',img:'img/fav/shows/breaking.png'},
  {id:'lotus',name:'The White Lotus',img:'img/fav/shows/lotus.png'},
  {id:'shrinking',name:'Shrinking',img:'img/fav/shows/shrinking.png'},
  {id:'poker',name:'Poker Face',img:'img/fav/shows/poker.png'},
  {id:'fallout',name:'Fallout',img:'img/fav/shows/fallout.png'},
  {id:'diplomat',name:'The Diplomat',img:'img/fav/shows/diplomat.png'},
  {id:'interview',name:'Interview with the Vampire',img:'img/fav/shows/interview.png'},
  {id:'heartstopper',name:'Heartstopper',img:'img/fav/shows/heartstopper.png'},
  {id:'bakeoff',name:'The Great British Bake Off',img:'img/fav/shows/bakeoff.png'},
 ]},
 {k:'books',label:'Books I\'m reading',poster:true,items:[
  {id:'beloved',name:'Beloved',by:'Toni Morrison',img:'img/fav/books/beloved.png'},
  {id:'vanishing',name:'The Vanishing Half',by:'Brit Bennett',img:'img/fav/books/vanishing.png'},
  {id:'circe',name:'Circe',by:'Madeline Miller',img:'img/fav/books/circe.png'},
  {id:'martian',name:'The Martian',by:'Andy Weir',img:'img/fav/books/martian.png'},
  {id:'educated',name:'Educated',by:'Tara Westover',img:'img/fav/books/educated.png'},
  {id:'atomic',name:'Atomic Habits',by:'James Clear',img:'img/fav/books/atomic.png'},
  {id:'hamnet',name:'Hamnet',by:'Maggie O\'Farrell',img:'img/fav/books/hamnet.png'},
  {id:'klara',name:'Klara and the Sun',by:'Kazuo Ishiguro',img:'img/fav/books/klara.png'},
  {id:'project',name:'Project Hail Mary',by:'Andy Weir',img:'img/fav/books/project.png'},
  {id:'thursday',name:'The Thursday Murder Club',by:'Richard Osman',img:'img/fav/books/thursday.png'},
  {id:'solomon',name:'Song of Solomon',by:'Toni Morrison',img:'img/fav/books/solomon.png'},
  {id:'crawdads',name:'Where the Crawdads Sing',by:'Delia Owens',img:'img/fav/books/crawdads.png'},
  {id:'evelyn',name:'The Seven Husbands of Evelyn Hugo',by:'Taylor Jenkins Reid',img:'img/fav/books/evelyn.png'},
  {id:'midnight',name:'The Midnight Library',by:'Matt Haig',img:'img/fav/books/midnight.png'},
  {id:'lessons',name:'Lessons in Chemistry',by:'Bonnie Garmus',img:'img/fav/books/lessons.png'},
  {id:'tomorrow',name:'Tomorrow, and Tomorrow, and Tomorrow',by:'Gabrielle Zevin',img:'img/fav/books/tomorrow.png'},
  {id:'pachinko',name:'Pachinko',by:'Min Jin Lee',img:'img/fav/books/pachinko.png'},
  {id:'normal',name:'Normal People',by:'Sally Rooney',img:'img/fav/books/normal.png'},
  {id:'homegoing',name:'Homegoing',by:'Yaa Gyasi',img:'img/fav/books/homegoing.png'},
  {id:'american',name:'An American Marriage',by:'Tayari Jones',img:'img/fav/books/american.png'},
  {id:'mango',name:'The House on Mango Street',by:'Sandra Cisneros',img:'img/fav/books/mango.png'},
  {id:'gilead',name:'Gilead',by:'Marilynne Robinson',img:'img/fav/books/gilead.png'},
  {id:'bewilderment',name:'Bewilderment',by:'Richard Powers',img:'img/fav/books/bewilderment.png'},
  {id:'cloud',name:'Cloud Cuckoo Land',by:'Anthony Doerr',img:'img/fav/books/cloud.png'},
  {id:'fourth',name:'Fourth Wing',by:'Rebecca Yarros',img:'img/fav/books/fourth.png'},
  {id:'sapiens',name:'Sapiens',by:'Yuval Noah Harari',img:'img/fav/books/sapiens.png'},
  {id:'priory',name:'The Priory of the Orange Tree',by:'Samantha Shannon',img:'img/fav/books/priory.png'},
  {id:'legendborn',name:'Legendborn',by:'Tracy Deonn',img:'img/fav/books/legendborn.png'},
  {id:'yellowface',name:'Yellowface',by:'R.F. Kuang',img:'img/fav/books/yellowface.png'},
  {id:'babel',name:'Babel',by:'R.F. Kuang',img:'img/fav/books/babel.png'},
  {id:'creative',name:'The Creative Act',by:'Rick Rubin',img:'img/fav/books/creative.png'},
  {id:'crying',name:'The Crying Book',by:'Heather Christle',img:'img/fav/books/crying.png'},
 ]},
 {k:'games',label:'Games I\'m playing',poster:true,items:[
  {id:'stardew',name:'Stardew Valley',img:'img/fav/games/stardew.png'},
  {id:'zelda',name:'Zelda: Tears of the Kingdom',img:'img/fav/games/zelda.png'},
  {id:'hades',name:'Hades',img:'img/fav/games/hades.png'},
  {id:'animal',name:'Animal Crossing',img:'img/fav/games/animal.png'},
  {id:'nba2k',name:'NBA 2K',img:'img/fav/games/nba2k.png'},
  {id:'fifa',name:'EA Sports FC',img:'img/fav/games/fifa.png'},
  {id:'cod',name:'Call of Duty',img:'img/fav/games/cod.png'},
  {id:'minecraft',name:'Minecraft',img:'img/fav/games/minecraft.png'},
  {id:'baldurs',name:'Baldur\'s Gate 3',img:'img/fav/games/baldurs.png'},
  {id:'fortnite',name:'Fortnite',img:'img/fav/games/fortnite.png'},
  {id:'overwatch',name:'Overwatch',img:'img/fav/games/overwatch.png'},
  {id:'apex',name:'Apex Legends',img:'img/fav/games/apex.png'},
  {id:'valorant',name:'Valorant',img:'img/fav/games/valorant.png'},
  {id:'rocket',name:'Rocket League',img:'img/fav/games/rocket.png'},
  {id:'gta',name:'Grand Theft Auto',img:'img/fav/games/gta.png'},
  {id:'reddead',name:'Red Dead Redemption 2',img:'img/fav/games/reddead.png'},
  {id:'elden',name:'Elden Ring',img:'img/fav/games/elden.png'},
  {id:'hollow',name:'Hollow Knight',img:'img/fav/games/hollow.png'},
  {id:'celeste',name:'Celeste',img:'img/fav/games/celeste.png'},
  {id:'splatoon',name:'Splatoon',img:'img/fav/games/splatoon.png'},
  {id:'pokemon',name:'Pokémon Scarlet',img:'img/fav/games/pokemon.png'},
  {id:'mario',name:'Super Mario Odyssey',img:'img/fav/games/mario.png'},
  {id:'halo',name:'Halo',img:'img/fav/games/halo.png'},
  {id:'sims',name:'The Sims',img:'img/fav/games/sims.png'},
  {id:'league',name:'League of Legends',img:'img/fav/games/league.png'},
  {id:'wow',name:'World of Warcraft',img:'img/fav/games/wow.png'},
  {id:'among',name:'Among Us',img:'img/fav/games/among.png'},
  {id:'ittakes',name:'It Takes Two',img:'img/fav/games/ittakes.png'},
  {id:'street',name:'Street Fighter',img:'img/fav/games/street.png'},
  {id:'tetris',name:'Tetris',img:'img/fav/games/tetris.png'},
  {id:'uncharted',name:'Uncharted',img:'img/fav/games/uncharted.png'},
  {id:'godofwar',name:'God of War',img:'img/fav/games/godofwar.png'},
 ]},
];
const FAV_BY={}; FAV_CATS.forEach(c=>{const m={}; c.items.forEach(i=>m[i.id]=i); FAV_BY[c.k]=m;});
const FAV_KEYS=FAV_CATS.map(c=>c.k);
const CAUSES=['Animal rescue','Youth sports','Local schools','Food banks','Mental health','The arts','Climate','Veterans','Housing','Voting access','Public libraries','Neighborhood cleanups'];

const emptyFavs=()=>{const o={}; FAV_KEYS.forEach(k=>o[k]=[]); return o;};
/* Demo seeds. Interest tags stay genres; team names live only in favs. */
const FAV_SEEDS={
 maya:{teams:['lions'],artists:['aretha','stevie'],songs:['respect'],movies:['moonlight','getout'],shows:['bear'],books:['beloved'],games:['stardew']},
 jess:{teams:['sky'],artists:['sza','lizzo'],songs:['kill','aboutdamn'],movies:['ladybird'],shows:['hacks','abbott'],books:['lessons'],games:['animal']},
 priya:{teams:['wolverines'],artists:['hozier','mitski'],songs:['almost','nobody'],movies:['pastlives'],shows:['slow'],books:['circe','pachinko'],games:['celeste']},
 dana:{teams:['tigers'],artists:['noname','orion'],songs:['rain'],movies:['everything'],shows:['reservation'],books:['hamnet'],games:['stardew','ittakes']},
 hannah:{teams:['spartans'],artists:['phoebe'],songs:['motion'],movies:['before'],shows:['heartstopper'],books:['educated','midnight'],games:['animal']},
 rhea:{teams:['pistons','lions'],artists:['stevie'],songs:['superstition'],movies:['whiplash'],shows:['ted'],books:['atomic'],games:['fifa']},
 nia:{teams:['cityfc'],artists:['teena','anita'],songs:['square'],movies:['hidden'],shows:['insecure'],books:['homegoing','american'],games:['sims']},
 diego:{teams:['lions','pistons'],artists:['eminem'],songs:['lose'],movies:['topgun'],shows:['lastofus'],books:['project'],games:['nba2k','cod']},
 kenji:{teams:['redwings'],artists:['fontaines'],songs:['boys'],movies:['dune','spirited'],shows:['severance'],books:['klara'],games:['elden','zelda']},
 theo:{teams:['tigers'],artists:['noah'],songs:['stick'],movies:['up','coco'],shows:['bakeoff'],books:['thursday'],games:['minecraft']},
 leo:{teams:['pistons'],artists:['dilla'],songs:['waves'],movies:['interstellar'],shows:['wire'],books:['sapiens'],games:['reddead']},
 andre:{teams:['pistons','lakers'],artists:['kendrick','sza'],songs:['humble','kill'],movies:['blackpanther'],shows:['atl'],books:['solomon'],games:['nba2k','fifa']}
};
const CAUSE_SEEDS={maya:['Animal rescue','The arts'],jess:['Mental health'],priya:['Public libraries'],dana:['Local schools'],rhea:['Youth sports'],nia:['Housing','Voting access'],diego:['Veterans'],theo:['Youth sports']};
const DATE_SEEDS={
 maya:['Tacos somewhere loud, then ice cream somewhere quiet.'],
 jess:['Bad karaoke and a late diner.'],
 priya:['A long walk and a bookstore.'],
 dana:['A Saturday farmers market.'],
 rhea:['A morning run, then coffee.'],
 diego:['Tacos, somewhere public and bright.'],
 kenji:['Ramen in Midtown.'],
 theo:['Pancakes, then a park with the kids.']
};
const VOICE_SEEDS={maya:{prompt:'My ideal Sunday',sec:14},jess:{prompt:'The way to my heart',sec:9},priya:{prompt:'I geek out about',sec:18}};
const POLL_SEEDS={
 maya:{q:'Pick the best first date',opts:['Tacos and a walk','A record store wander','Coffee and a dog park']},
 jess:{q:'Best Friday night?',opts:['Karaoke','A concert','A quiet kitchen']},
 rhea:{q:'Saturday morning?',opts:['A long run','Pancakes in bed','Farmers market']}
};
PEOPLE.forEach(p=>{
 p.favs=Object.assign(emptyFavs(), FAV_SEEDS[p.id]||{});
 p.causes=CAUSE_SEEDS[p.id]||[];
 p.dateIdeas=DATE_SEEDS[p.id]|| (p.date?[p.date]:[]);
 if(VOICE_SEEDS[p.id]) p.voice=VOICE_SEEDS[p.id];
 if(POLL_SEEDS[p.id]) p.poll=POLL_SEEDS[p.id];
});
