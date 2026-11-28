/* Garden Notes data: seeds, reminders, questions, cage materials and guides.
   Edit this file on GitHub (pencil icon), then Commit. Copy an existing line to add one.
   Dates are 'YYYY-MM-DD' (reminders) or 'MM-DD' (planting windows, repeat every year).
   Keep commas between items and the quotes balanced; if the site goes blank, undo the last commit. */
const AF=[['05-15','05-31']]; /* direct sow after last frost */

const SEEDS=[
{id:1,cat:'Flowers',p:'Marigold',v:'Strawberry Blonde',sow:AF,sp:'6"',dp:'1/4"',gm:'7–14 days',dt:'Summer blooms',n:'Repels nematodes and whitefly near tomatoes. Keep away from beans.'},
{id:2,cat:'Flowers',p:'Marigold',v:'Star-Spangled',sow:AF,sp:'9–12"',dp:'1/4"',gm:'7–14 days',dt:'About 70 days to bloom',n:'Container friendly. Blooms change color with temperature.'},
{id:3,cat:'Flowers',p:'Nasturtium',v:'Double Dwarf Jewel',sow:AF,sp:'12"',dp:'1/2"',gm:'10–14 days',dt:'Spring to summer',n:'Rub seed with a nail file. Do not fertilize. Edible. Aphid trap crop.'},
{id:4,cat:'Flowers',p:'Nasturtium',v:'Alaska',sow:AF,sp:'12"',dp:'1/2"',gm:'10–14 days',dt:'Spring to summer',n:'Variegated leaves. Same rules as Double Dwarf Jewel.'},
{id:5,cat:'Flowers',p:'Sunflower',v:"Fun 'N Sun Blend",sow:AF,sp:'12–18"',dp:'1"',gm:'7–14 days',dt:'Summer',n:'4–6 ft tall. Plant on the north end so it does not shade other crops.'},
{id:6,cat:'Flowers',p:'Sunflower',v:'Candy Mountain Hybrid',sow:AF,sp:'12–18"',dp:'1"',gm:'7–14 days',dt:'Summer',n:'8–10 ft tall, burgundy on yellow. Stake against wind.'},
{id:7,cat:'Flowers',p:'Sunflower',v:'Tiger Eye Hybrid',sow:AF,sp:'12–18"',dp:'1"',gm:'7–14 days',dt:'Summer',n:'24–30 inches tall. Container friendly, up to 8 blooms per plant.'},
{id:8,cat:'Flowers',p:'Lupine',v:'Russell Hybrid',hand:true,sow:[['05-29','06-05']],sp:'12"',dp:'1/4"',gm:'18–21 days',dt:'Blooms from year 2',n:'Your dates: May 29 – Jun 5. Direct sow only. Nick or soak first. Could also be dormant-sown in fall (see Guides).'},
{id:9,cat:'Herbs',p:'Basil',v:'San Remo',sow:AF,sp:'6"',dp:'1/4"',gm:'7–14 days',dt:'Until frost',n:'About 36" tall. Pinch buds. Best for pesto.'},
{id:10,cat:'Herbs',p:'Basil',v:'Large Leaf (organic)',sow:AF,sp:'6"',dp:'1/4"',gm:'7–14 days',dt:'Until frost',n:'18–24" tall. Freeze extra in olive oil ice cubes.'},
{id:11,cat:'Herbs',p:'Basil',v:'Monteverde Late Flowering',sow:AF,sp:'6"',dp:'1/4"',gm:'7–14 days',dt:'Until frost',n:'28–32" tall. Strong downy mildew resistance for humid summers.'},
{id:12,cat:'Herbs',p:'Parsley',v:'Green Dream',sow:AF,sp:'6"',dp:'1/4"',gm:'14–21 days',dt:'Season-long',n:'Biennial, so it overwinters. Soak seed 24 hours.'},
{id:13,cat:'Herbs',p:'Parsley',v:'Italian Flat Leaf (organic)',sow:AF,sp:'6"',dp:'1/4"',gm:'14–21 days',dt:'Season-long',n:'Biennial. Soak seed 24 hours.'},
{id:14,cat:'Herbs',p:'Cilantro',v:'Coriander (500 seeds)',sow:[['05-15','06-30'],['07-25','08-31'],['11-15','12-05']],sp:'12"',dp:'1/4"',gm:'14–21 days',dt:'Succession sow',n:'Sow every 2–3 weeks. Bolts in heat. Let some bolt for coriander seed. Fall dormant sowing in a raised bed also planned.'},
{id:15,cat:'Herbs',p:'Chives',v:'Garlic (organic)',sow:AF,sp:'3"',dp:'1/4"',gm:'7–14 days',dt:'Perennial',n:'Divide clumps every 3 years.'},
{id:16,cat:'Herbs',p:'Thyme',v:'Organic',ind:[['03-01','03-15']],tr:[['05-15','05-31']],sp:'12"',dp:'1/4"',gm:'14–21 days',dt:'Perennial',n:'Zones 5–9, permanent here. Drought tolerant once established.'},
{id:17,cat:'Herbs',p:'Rosemary',v:'(variety not recorded)',ind:[['02-22','03-08']],tr:[['05-15','05-31']],sp:'18"',dp:'1/4"',gm:'14–21 days',dt:'Until frost',n:'Treat as an annual. Bring indoors before a hard freeze.'},
{id:18,cat:'Herbs',p:'Sage',v:'Broad Leaf (organic)',ind:[['02-22','03-08']],tr:[['05-15','05-31']],sp:'18"',dp:'1/8"',gm:'14–21 days',dt:'Perennial',n:'Zones 4–8. Good for Thanksgiving stuffing.'},
{id:19,cat:'Vegetables',p:'Tomato',v:'Groundswell Beefsteak',sow:[['05-15','05-31']],sp:'3–4 ft',dp:'1/4"',gm:'7–10 days',dt:'About 70 days',n:'Burpee Garden Sown: direct sow, no indoor start. 1 lb+ fruit.'},
{id:20,cat:'Vegetables',p:'Tomato',v:'SuperSauce Hybrid',ind:[['03-29','04-12']],tr:[['05-15','05-31']],sp:'3–4 ft',dp:'1/4"',gm:'7–10 days',dt:'About 70 days after transplant',n:'70–75°F to germinate. About 2 lb, nearly seedless.'},
{id:21,cat:'Vegetables',p:'Tomato',v:'Brandy Boy Hybrid',ind:[['03-29','04-12']],tr:[['05-15','05-31']],sp:'3–4 ft',dp:'1/4"',gm:'7–10 days',dt:'75–78 days after transplant',n:'14–16 oz pink fruit. Brandywine flavor, more disease resistance.'},
{id:22,cat:'Vegetables',p:'Tomato',v:'Brandywine Pink (organic)',ind:[['03-29','04-12']],tr:[['05-15','05-31']],sp:'3–4 ft',dp:'1/4"',gm:'7–10 days',dt:'75–90 days after transplant',n:'Heirloom, delicate. Add calcium. Low-nitrogen, high-potassium feed at flowering.'},
{id:23,cat:'Vegetables',p:'Sweet pepper',v:'Groundfather Hybrid',sow:[['05-15','05-31']],sp:'3–4 ft',dp:'1/4"',gm:'10–21 days',dt:'About 75 days',n:'Burpee Garden Sown: direct sow, no indoor start.'},
{id:24,cat:'Vegetables',p:'Cucumber',v:'Sweet Success Hybrid',sow:AF,sp:'36" hills',dp:'1"',gm:'7–14 days',dt:'58 days',n:'Thin to 2–3 per hill. Trellis for straight fruit.'},
{id:25,cat:'Vegetables',p:'Brussels sprouts',v:'Green Gems Hybrid',ind:[['03-15','03-29']],tr:[['05-15','05-31']],sp:'18"',dp:'1/4"',gm:'10–21 days',dt:'85–95 days after transplant',n:'2026 crop failed to green worms. Next year: transplant in mid to late May, row cover at once, Bt if caterpillars show up, new bed.'},
{id:26,cat:'Vegetables',p:'Asparagus',v:'Mary Washington',ind:[['03-08','03-22']],sp:'18" in row',dp:'1/2"',gm:'Soak 24 hours first',dt:'First harvest in year 3',n:'20–30 year crop. Year 1 grow roots, year 2 set roots.'},
{id:27,cat:'Vegetables',p:'Turnip',v:'Golden Globe (organic)',sow:[['04-01','04-30'],['07-25','08-31'],['09-06','09-10']],sp:'Rows 18–24"',dp:'1/2"',gm:'7–14 days',dt:'About 55 days',n:'Thanksgiving 2027 soufflé: sow Sep 6–10, 2027, harvest about Nov 1–4. Frost sweetens them. Turnips are a brassica, so skip the oval metal bed (Brussels sprouts were there in 2026).'},
{id:28,cat:'Beans & Peas',p:'Pole lima bean',v:'King of the Garden',hand:true,sow:[['05-29','06-26']],sp:'6"',dp:'1"',gm:'7–14 days',dt:'About 105 days',n:'Your dates: May 29 – Jun 26. Grows to 12 ft. Soil 70°F+ or seed rots. Dry pods on the vine for Thanksgiving.'},
{id:29,cat:'Beans & Peas',p:'Bush bean',v:'Desperado',sow:AF,sp:'6"',dp:'1"',gm:'7–14 days',dt:'55 days',n:'No trellis. Resists bean mosaic virus.'},
{id:30,cat:'Beans & Peas',p:'Pole bean',v:'Seychelles',hand:true,sow:[['05-29','06-26']],sp:'6"',dp:'1"',gm:'7–14 days',dt:'55 days',n:'Your dates: May 29 – Jun 26. 7–9 ft, trellis. Let pods dry in October for dried beans.'},
{id:31,cat:'Beans & Peas',p:'Pea',v:'Sugar Snap',sow:[['03-25','04-30'],['07-25','08-10']],sp:'2"',dp:'1"',gm:'7–14 days',dt:'About 70 days',n:'Cool season. Spring sow late March to April, or late July to early August for a fall crop.'},
{id:32,cat:'Beans & Peas',p:'Asparagus bean',v:'Yardlong',hand:true,sow:[['05-29','06-26']],sp:'6"',dp:'1"',gm:'7–14 days',dt:'About 50 days',n:'Your dates: May 29 – Jun 26. Pick under 18". Blanch and freeze extra. Needs a trellis.'}
];

const EXTRAS=[
{id:'e1',cat:'Extra packets',p:'Dichondra',v:'"Pink Lady\'s Slipper" packet (frost-tender groundcover)',ind:[['03-01','03-15']],sow:[['05-10','05-31']],sp:'—',dp:'—',gm:'—',dt:'—',n:'Not the orchid. Test-sow a few indoors first, rest after last frost.'},
{id:'e2',cat:'Extra packets',p:'Moss verbena',v:'Purple',ind:[['02-01','03-31']],tr:[['05-15','05-31']],sp:'—',dp:'Surface',gm:'2–4 weeks at 65–70°F',dt:'—',n:'Needs light to germinate. Frost-tender in Zone 6.'},
{id:'e3',cat:'Extra packets',p:'Clematis',v:'Mixed perennial vine seed',sow:[['10-07','10-31']],sp:'—',dp:'1/4"',gm:'Months to over a year',dt:'Blooms in a few years',n:'Sow in pots, leave outside under hardware cloth. Needs cold.'},
{id:'e4',cat:'Extra packets',p:'Creeping thyme mix',v:'"Mix Creeping Thyme Seeds" packet',ind:[['02-15','03-31']],tr:[['05-15','05-31']],sow:[['11-15','12-05']],sp:'8–12"',dp:'Surface',gm:'—',dt:'Perennial',n:'Dormant-sow in late November on bare soil, press in, do not cover. Or surface-sow indoors in Feb–Mar and transplant after mid-May.'},
{id:'e5',cat:'Extra packets',p:'Creeping thyme / flower mix',v:'GMBTHO "3000+ Mix" (bought June 2024)',sow:[['11-15','12-05']],ind:[['02-15','03-31']],tr:[['05-15','05-31']],sp:'8–12"',dp:'Surface',gm:'—',dt:'Perennial',n:'Seed is 2+ years old, sow thick. Likely the "creeping flower mix" in your calendar note (unconfirmed). Blue and yellow flowers in the listing photos are not thyme.'},
{id:'e6',cat:'Extra packets',p:'Bumblebee Bonanza',v:'Wildflower mix (Beauty Beyond Belief, 1 oz)',sow:[['11-01','12-05']],sp:'—',dp:'1/8–1/4"',gm:'—',dt:'—',n:'Mix 4 parts dry sand to 1 part seed. Rake in, thin mulch. Keep moist 4–6 weeks. Own patch, separate from Monarch Rescue.'},
{id:'e7',cat:'Extra packets',p:'Monarch Rescue',v:'Wildflower mix (Beauty Beyond Belief, 1 oz)',sow:[['11-01','12-05']],sp:'—',dp:'1/8–1/4"',gm:'—',dt:'—',n:'Has butterfly milkweed (needs cold winter, takes a couple of years to bloom). Same sand ratio. Own patch.'},
{id:'e8',cat:'Extra packets',p:'Drought-Tolerant Wildflower',v:'Wildflower mix (Beauty Beyond Belief, 1 oz)',sow:[['11-01','12-05']],sp:'—',dp:'1/8–1/4"',gm:'—',dt:'—',n:'Sunniest, best-draining spot. Same sand ratio.'},
{id:'e9',cat:'Extra packets',p:'"Perennial" Wildflower Mixture',v:'About 17 species, mostly annuals',sow:[['11-15','12-05']],sp:'—',dp:'Surface',gm:'—',dt:'—',n:'Mix 1 part seed to 10 parts sand or soil. Press in, do not bury.'},
{id:'e10',cat:'Extra packets',p:'Russell lupine (bulk)',v:'Outsidepride, 1/4 lb, about 3 years old',sow:[['11-01','12-05'],['05-01','05-31']],sp:'—',dp:'1/8–1/4"',gm:'Lower than labeled',dt:'Blooms from year 2',n:'Nick, then soak 8–24 hours. Sow thicker. Test 20 seeds overnight if unsure.'},
{id:'e11',cat:'Extra packets',p:'Calico aster',v:'Already growing in the yard',sow:[['11-01','12-05']],sp:'—',dp:'Surface',gm:'—',dt:'Self-sows',n:'Collect dry seed heads late Oct–Nov. Divide clumps in April. Keep out of the strawberry strip.'}
];

/* Dated phone reminders (from your calendar) */
const TASKS=[
{id:'t1',d:'2026-10-07',t:'Sow clematis in pots',a:'Seeds'},
{id:'t2',d:'2026-10-15',t:'Plant garlic',a:'Seeds'},
{id:'t3',d:'2026-10-26',t:'Check calico aster seed heads',a:'Aster'},
{id:'t4',d:'2026-11-02',t:'Check calico aster seed heads',a:'Aster'},
{id:'t5',d:'2026-11-09',t:'Check calico aster seed heads',a:'Aster'},
{id:'t6',d:'2026-11-16',t:'Check calico aster seed heads',a:'Aster'},
{id:'t7',d:'2026-10-29',t:'Top the Brussels sprouts plants',a:'Brussels sprouts',moot:'No longer needed: the 2026 crop failed.'},
{id:'t8',d:'2026-11-01',t:'Dormant-sowing window opens',a:'Dormant sowing'},
{id:'t9',d:'2026-11-15',t:'Dormant-sow wildflowers, lupines and thymes',a:'Dormant sowing',note:'Not confirmed whether this happened or on what day.'},
{id:'t10',d:'2026-11-20',t:'Cover strawberries with straw',a:'Strawberries',note:'Newer rule: cover after the first hard freeze (28°F or lower), not on a fixed date.'},
{id:'t11',d:'2027-02-22',t:'Start rosemary and sage indoors',a:'Seeds'},
{id:'t12',d:'2027-03-01',t:'Start moss verbena and thyme indoors; test-sow dichondra',a:'Seeds'},
{id:'t13',d:'2027-03-08',t:'Sow asparagus seed indoors (soak 24 hours first)',a:'Seeds'},
{id:'t14',d:'2027-03-15',t:'Start Brussels sprouts indoors',a:'Seeds'},
{id:'t15',d:'2027-03-29',t:'Start tomatoes indoors: SuperSauce, Brandy Boy, Brandywine Pink',a:'Seeds'},
{id:'t16',d:'2027-04-05',t:'Sow peas and any spring wildflower backups',a:'Seeds'},
{id:'t17',d:'2027-04-12',t:'Divide calico aster clumps',a:'Aster'},
{id:'t18',d:'2027-05-05',t:'Last frost window begins: check the forecast',a:'Weather'},
{id:'t19',d:'2027-05-05',t:'Pull straw back from the strawberries',a:'Strawberries'},
{id:'t20',d:'2027-05-15',t:'Direct sow and transplant day',a:'Seeds'},
{id:'t21',d:'2027-05-29',t:'Sow pole lima, Seychelles and yardlong beans',a:'Seeds',note:'Soil 70°F or warmer. Your window runs to June 26.'},
{id:'t22',d:'2027-09-06',t:'Sow Golden Globe turnips for Thanksgiving 2027',a:'Seeds'},
{id:'w1',d:'2027-03-01',t:'Order rain barrels (check the Great American Rain Barrel town list)',a:'Water',note:'Suggested date. Town programs usually take orders in March and April.'},
{id:'w2',d:'2027-04-15',t:'Set up the rain barrels (see the Rain barrel guide)',a:'Water',note:'Suggested date: after the hard freezes are over.'},
{id:'w3',d:'2027-11-01',t:'Drain the rain barrels and switch the diverter to winter',a:'Water',note:'Suggested date: before the first hard freeze.'},
{id:'s1',d:'2027-02-15',t:'Set up the seed-starting station (light on a timer, heat mat, trays) and test it for 2 days',a:'Seed starting',note:'Suggested. Rosemary and sage start Feb 22.'},
{id:'s2',d:'2027-04-20',t:'Pot up the tomato seedlings into 3–4" pots, burying the stem a little deeper',a:'Seed starting',note:'Suggested, once they have 2 sets of true leaves.'},
{id:'h1',d:'2027-05-05',t:'Hardening off, days 1–2: 1–2 hours outside in shade, out of the wind',a:'Hardening off',note:'Suggested. Bring them in at night. Skip days that are cold, windy or stormy.'},
{id:'h2',d:'2027-05-07',t:'Hardening off, days 3–4: 3–4 hours, with some morning sun',a:'Hardening off',note:'Suggested. Water a little less often, but don\'t let them wilt. Heat mat off.'},
{id:'h3',d:'2027-05-09',t:'Hardening off, days 5–7: most of the day, with full sun by day 7',a:'Hardening off',note:'Suggested. Still bring them in at night.'},
{id:'h4',d:'2027-05-12',t:'Hardening off, days 8–10: leave them out overnight if lows stay above 45–50°F',a:'Hardening off',note:'Suggested. Then transplant on a cloudy day or in the evening and water right away. Tomatoes can wait until late May if nights are cold.'},
{id:'p1',d:'2027-04-20',t:'Buy insect netting or row cover, hoops, and Bt (kurstaki) before transplant',a:'Pests',note:'Suggested. Have it on hand before the Brussels sprouts go out.'},
{id:'p2',d:'2027-05-15',t:'Cover the Brussels sprouts with netting the day you transplant; bury or weight the edges',a:'Pests',note:'Suggested. White cabbage butterflies lay eggs within days.'},
{id:'p3',d:'2027-06-01',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p4',d:'2027-06-15',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p5',d:'2027-07-01',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p6',d:'2027-07-15',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p7',d:'2027-08-01',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p8',d:'2027-08-15',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p9',d:'2027-09-01',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p10',d:'2027-09-15',t:'Brassica check: look under leaves for small yellow eggs and green caterpillars; check the netting for gaps',a:'Pests',note:'Suggested, every 2 weeks June to mid-September. Handpick, or spray Bt on leaf undersides if caterpillars show.'},
{id:'p11',d:'2027-06-25',t:'Watch for Japanese beetles on beans and roses; knock them into soapy water in the morning',a:'Pests',note:'Suggested. Adults are common in MA from late June into August.'},
{id:'p12',d:'2027-07-10',t:'Check tomatoes for hornworms (look for dark droppings on lower leaves)',a:'Pests',note:'Suggested. Check weekly through August.'},
{id:'p13',d:'2027-09-07',t:'Net the new turnip rows (flea beetles and cabbageworm)',a:'Pests',note:'Suggested. Turnips are brassicas too.'}
];
const QUESTIONS=[
{id:'q1',t:'Is straw on the strawberries yet?',n:'Cover after the first hard freeze (28°F or lower).'},
{id:'q2',t:'Did the dormant sowing happen? Note the date in the Log.',n:'Planned for Nov 15, 2026.'},
{id:'q3',t:'Were the garlic and clematis planted, and aster seed collected?',n:'From the October reminders.'},
{id:'q4',t:'Does the strawberry strip get 6–8 hours of sun?',n:'Also test its pH separately (concrete can raise it).'},
{id:'q5',t:'Which packet is the "creeping flower mix"?',n:'Likely the GMBTHO 3000+ mix.'},
{id:'q7',t:'Which 4×8 bed has the 8 ft cage, and which has the 6 ft one?',n:'Write it in each bed\'s description on the Yard tab.'},
{id:'q6',t:'How does the mailbox box mount, and is the post in the ground or on a bracket?',n:'Decides the hardware sizes.'}
];

const CAGE=[['4×4×8 ft #2 Premium Fir posts',4,12.98],['2×12×16 ft #2 Premium Fir (cut to 8 ft)',3,47.12],['2×4×96" Premium Burrill Fir stud',6,4.25],['2×4×96" #2 Premium KD-HT stud',3,3.98],['Everbilt 4 ft × 50 ft 14-gauge welded wire',1,77.97],['GRK #10 × 3-1/8" structural screws (50-pk)',2,8.24],['Everbilt 1/4" × 3" stainless lag screws (5-pk)',7,1.0743],['Everbilt 1/4" × 1-1/4" stainless fender washers (20-pk)',3,5.97]];

/* Guides: body html is static, checkboxes use data-chk keys saved in state */
const GUIDES=[
{id:'g-sow',t:'Dormant sowing day',vis:'priv',s:'Wildflowers, lupines, thymes and aster go around the yard, not in the beds.',b:`
<p class="muted">Pick sunny, well-drained spots. Scrape grass and weeds down to bare, roughened soil. Seed will not establish through turf. Label each patch with the mix name and date.</p>
<h3>Order</h3>
<label class="chk"><input type="checkbox" data-chk="sow1"><span><b>Lupines first.</b> Nick both lots (Burpee Russell and the older Outsidepride bulk) with a file or sandpaper, then soak in warm water 8–24 hours until swollen. Sow the same day, 1/8–1/4" deep, in place, in full sun. Sow the older bulk seed thicker.</span></label>
<label class="chk"><input type="checkbox" data-chk="sow2"><span><b>Bumblebee Bonanza, Monarch Rescue, Drought-Tolerant:</b> mix 4 parts dry sand to 1 part seed, rake in 1/8–1/4", thin mulch layer. Each mix gets its own patch several feet apart. Drought-Tolerant goes in the sunniest, best-draining spot.</span></label>
<label class="chk"><input type="checkbox" data-chk="sow3"><span><b>"Perennial" Wildflower Mixture:</b> 1 part seed to 10 parts sand or soil. Press in without burying, little or no mulch.</span></label>
<label class="chk"><input type="checkbox" data-chk="sow4"><span><b>Surface-sow, press in, do not cover:</b> both creeping thymes (sow the 2024 packet thick), the creeping flower mix, and the calico aster seed you collected.</span></label>
<label class="chk"><input type="checkbox" data-chk="sow5"><span><b>Cilantro</b> goes in a raised bed, on the surface or about 1/4" deep.</span></label>
<label class="chk"><input type="checkbox" data-chk="sow6"><span>Water everything in once.</span></label>
<h3>Timing</h3>
<p>The point of dormant sowing is that seed sits cold and does not sprout until spring. Choose a dry day. Avoid a mild stretch (highs in the 60s) right after sowing. If sowing slips, wait for the next cold snap.</p>
<h3>Supplies</h3>
<ul><li>Rake or hoe, a small bag of dry play sand (you have sand already), shredded leaves or weed-free straw for a light cover.</li><li>No bagged fertilized soil for these. They want lean, well-drained ground.</li><li>Clematis pots need drainage holes, seed-starting mix and hardware cloth.</li></ul>`},
{id:'g-straw',t:'Strawberries along the rock wall',vis:'priv',s:'4 Cabot and 10 Evie-2, planted Oct 6–7, 2026. No fruit until 2027.',b:`
<h3>Checklist</h3>
<label class="chk"><input type="checkbox" data-chk="st1"><span>First hard freeze (28°F or lower) has happened</span></label>
<label class="chk"><input type="checkbox" data-chk="st2"><span>Straw is on</span></label>
<label class="chk"><input type="checkbox" data-chk="st3"><span>Confirmed 6–8 hours of sun on the strip</span></label>
<label class="chk"><input type="checkbox" data-chk="st4"><span>Tested strip pH separately (concrete can raise it; skip lime)</span></label>
<h3>Winter cover</h3>
<ul><li>Loose straw, not leaves (leaves mat down and smother crowns). Tuck around crowns, do not pack down.</li><li><b>Depth is undecided.</b> Our notes said 3–4". UNH Extension says 3–6" fluffy, and MOFGA (Maine) says at least 6". These crowns went in late, so lean toward the thicker end if you have the straw.</li><li>If there is no hard freeze by early December, cover anyway.</li><li>Do not trim healthy leaves. No fertilizer or lime.</li><li>Pull the straw back around May 5–10.</li></ul>
<h3>The two varieties</h3>
<ul><li><b>Cabot (4):</b> June-bearing, one big crop in mid to late June 2027. Let runners root to fill the row. Renovate only after harvest.</li><li><b>Evie-2 (10):</b> day-neutral, berries from late May or June to frost. Pinch off runners. Never renovate.</li><li>Keep the 4 Cabots together at one end and the 10 Evies at the other.</li></ul>
<p class="muted">Fall planting is later than the usual New England window (spring, or early September), so winter protection matters more. Not a reason to dig them up.</p>`},
{id:'g-bs',t:'Brussels sprouts, next try',vis:'pub',s:'The 2026 crop was eaten by green worms and never sprouted.',b:`
<ol><li>Start indoors about Mar 15. Transplant after the last frost, in mid to late May (the June 2026 transplants were late and stressed).</li><li>Put them in a different bed. The 2026 plants were in the oval metal bed, so use one of the 4×8 beds. Do not plant any brassica there in 2027.</li><li>Cover with floating row cover or insect netting right after transplanting and seal the edges.</li><li>Check leaf undersides weekly for small yellow eggs and handpick.</li><li>If caterpillars appear, spray Bt (<i>Bacillus thuringiensis kurstaki</i>, for example Dipel) on leaf undersides. It targets caterpillars and is safe for bees.</li><li>Top the plant 3–4 weeks before you want to harvest. Pick from the bottom up when sprouts are firm and 1–1.5". Frost sweetens them.</li></ol>
<p class="muted">The pest was probably imported cabbageworm (cabbage looper is possible). You said only "green worms", so it is not confirmed. Pull and bag the old plants. Do not compost them.</p>`},
{id:'g-cage',t:'Raised bed cage build',vis:'pub',s:'8 × 4 ft bed, 22.5" tall, 8 ft wire cage. Douglas Fir, charred. Total $350.60.',b:'__CAGE__'},
{id:'g-wood',t:'Wood guide for future builds',vis:'pub',s:'Lifespans are estimates from research, not lab figures.',b:`
<div class="tbl"><table><thead><tr><th>Wood</th><th>Lifespan</th><th>Notes</th></tr></thead><tbody>
<tr><td>Western red cedar</td><td>10–20 yrs (15–25+ charred)</td><td>Best overall. Food safe, best for charring, easy to find in the Northeast.</td></tr>
<tr><td>Redwood</td><td>15–25+ yrs</td><td>Premium, hard to find in New England. Ask for heartwood.</td></tr>
<tr><td>Black locust</td><td>25–40+ yrs</td><td>Longest lasting. Buy at local sawmills. Pre-drill everything.</td></tr>
<tr><td>Bald cypress</td><td>10–20 yrs</td><td>Great value, mostly South and East. Call New England yards.</td></tr>
<tr><td>White oak</td><td>10–15 yrs (15–20 charred)</td><td>Good local pick. Heavy, splits easily. White oak, not red.</td></tr>
<tr><td>Douglas Fir (yours)</td><td>8–12 yrs (12–18 charred)</td><td>Best value. Char the end grain and oil it.</td></tr>
<tr><td>Pine, untreated</td><td>3–5 yrs</td><td>Avoid.</td></tr>
<tr><td>Pressure-treated</td><td>15–25 yrs</td><td>Avoid for food beds. Never torch.</td></tr></tbody></table></div>
<p>At the yard: tighter growth rings, mostly heartwood, 2" nominal or thicker, no deep end checks. Rough cost of the same cage: about $450–550 in cedar, $600+ in redwood.</p>`},
{id:'g-soil',t:'Raised bed soil prep',vis:'priv',s:'Two 4 × 8 ft beds. Readings are from a Rapitest meter, which is rough.',b:`
<ul><li><b>Readings (Oct 6):</b> dry soil pH about 7. After watering, pH about 6.5–7 and fertility borderline. A lab test (UMass Amherst soil lab) would give real numbers.</li><li><b>Plan:</b> clear spent plants and diseased leaves, add 2–3" of compost. Do not mix wood chips into the soil. Use shredded leaves or straw as winter mulch.</li><li><b>Lime:</b> skip, pH is near neutral. <b>Calcium:</b> gypsum is safer (about 1 lb per 100 sq ft), best after a lab test. Blossom end rot is often uneven watering.</li><li><b>Compost:</b> 2" is about 11 cu ft and 3" about 16 cu ft across both beds. With 1 cu ft bags that is 11–16 bags.</li><li>Do not put strawberries where tomatoes, peppers or eggplant grew recently (verticillium).</li></ul>
<label class="chk"><input type="checkbox" data-chk="so1"><span>Compost added</span></label>
<label class="chk"><input type="checkbox" data-chk="so2"><span>Lab soil test sent</span></label>`},
{id:'g-mail',t:'Mailbox post finish',vis:'priv',s:'Charred Douglas Fir post. Clear penetrating oil, not a solid stain.',b:`
<ul><li><b>Chosen:</b> Behr Premium Transparent Waterproofing Wood Finish, Penetrating Oil, No. 4500 Clear. Black paint on the routed letters, copper preservative on the buried end.</li><li>Do not sand (it removes the char). Wire-brush loose soot, let dry, test on a charred scrap. Stain the letters first, then oil the post. Soak the end grain and buried end. Re-oil every few years.</li><li>Oil-soaked rags can catch fire: lay them flat outdoors or seal them in a water-filled metal can. Keep the torch away.</li><li><b>Hardware:</b> stainless or hot-dip galvanized only. #10 × 1-1/2" stainless screws with flat washers up through the box floor, 3 to 3-1/8" structural screws for the mounting board, 3/8" × 4" stainless carriage bolts for a brace. Pre-drill every hole.</li><li>Untreated Douglas Fir in the ground lasts about 8–12 years. A gravel base or metal bracket slows rot.</li></ul>`},
{id:'g-ext',t:'Soil warming and season extension',vis:'pub',s:'What the sources say, checked Nov 2026.',b:`
<ul><li><b>Black plastic mulch:</b> soil up to 5°F warmer at 2" and 3°F at 4" than bare soil (UMass Extension, citing Penn State). Best in early spring.</li><li><b>Red plastic for tomatoes:</b> about 12% more marketable fruit on average, from none to 20% (Kansas State). Results vary.</li><li><b>Clear plastic tunnel or cage cover:</b> warms a lot on sunny days, but one layer can drop to the outside temperature on a cold, clear night (Cornell). Add heavy floating row cover under the plastic for a real night-time gain.</li><li>Cheap options: poly over the cage, row cover, dark water jugs for thermal mass, deep straw mulch, twin-wall polycarbonate in place of the wire panels.</li><li>Cool-season crops that suit a cover: spinach, kale, arugula, chard, lettuce, radishes, turnips, mâche.</li></ul>`},
{id:'g-rain',t:'Rain barrel system: DIY build',vis:'pub',s:'Two linked 60-gallon barrels on a block stand. About 120 gallons, roughly 2 weeks of watering for about 100 sq ft of beds.',b:`
<h3>The plan</h3>
<ul><li><b>What it is:</b> One downspout feeds a diverter, then barrel 1, then barrel 2 through a link hose. Overflow goes to a garden bed or away from the house. A spigot on each barrel feeds a soaker hose or a watering can.</li><li><b>Why this size:</b> 1" of water a week on about 100 sq ft of beds is about 60 gallons (sq ft × inches × 0.623). Two barrels give about 2 weeks. One inch of rain on 500 sq ft of roof is about 310 gallons, so a single storm refills both. Storage is the limit, not the roof.</li><li><b>Upgrade later:</b> A 275-gallon IBC tote covers 3–4 dry weeks. Full, it weighs about 2,300 lb, so it needs a solid, level base. Only buy one that held food-grade contents, and cover it against sunlight to stop algae.</li></ul>
<h3>Shopping list (prices checked Nov 27, 2026)</h3>
<p class="muted">Before you buy: measure your downspout (2×3" or 3×4"), the barrel footprint, and the distance from the barrels to each bed.</p>
<label class="chk"><input type="checkbox" data-chk="sh1"><span><b>2 rain barrels, 60 gal.</b> Great American Rain Barrel: $111.99–119.99 at Wayfair, $149.95 at Eartheasy. A town program in March–April is about $80–89 each.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh2"><span><b>1 diverter kit.</b> EarthMinded RBK-0001 for 2×3" spouts, $39.99 at Home Depot. It has a separate 3×4" version (F-RN097).</span></label>
<label class="chk"><input type="checkbox" data-chk="sh3"><span><b>1 linking kit, only if the barrels come without a link hose.</b> EarthMinded RBL-0001, $19.98 at Home Depot. Check that it fits the barrel's 3/4" ports first.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh4"><span><b>About 18 concrete blocks, 8×8×16".</b> That's 2 courses of 9 for a pad about 48×24" under two barrels. Adjust to your barrels' footprint. Blocks are about 28 lb each, and the price is in-store only.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh5"><span><b>About 6 bags of paver base, 0.5 cu ft.</b> That's 4" deep over about 8 sq ft. Quikrete is $6.99 at Ace. Some reviews say the Pavestone bags at Home Depot are inconsistent, so look in the bag first.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh6"><span><b>4 soaker hoses, 25 ft, 3/8".</b> One loop each for Bed 1, Bed 2, the oval bed and the strawberry strip. Vigoro is $14.98 at Home Depot. If a hose comes with a flow-restrictor washer, take it out for barrel use.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh7"><span><b>1 rain gauge.</b> AcuRite 5" glass is $3.88 at Home Depot, or Taylor 7" is $12.99.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh8"><span><b>Optional: a zero-pressure timer.</b> Blumat Gravity System Timer, $54 (Sustainable Village). Normal hose timers won't open at barrel pressure.</span></label>
<label class="chk"><input type="checkbox" data-chk="sh9"><span><b>Optional: a garden hose and a hose Y-splitter with shutoffs</b>, if the beds are far from the barrels.</span></label>
<p><b>Tools you likely have:</b> a 2–4 ft level, a shovel, a hand tamper (or a 4×4 offcut), a hacksaw for the downspout, a drill, a tape measure, gloves.</p>
<p><b>Rough total (my math):</b> about $344 with town-program barrels, $390 with Wayfair barrels, or $466 with Eartheasy barrels. All three include the diverter, linking kit, 6 bags of base, 4 soakers and a gauge. The blocks, the $54 timer and tax are extra.</p>
<h3>Pick the spot</h3>
<ul><li>Use the downspout closest to the beds. Water only runs downhill, so the barrel bottoms must sit higher than the beds.</li><li>Shade or an opaque barrel keeps algae down. Keep the barrels at least a few feet clear of the foundation. Make sure overflow can drain away from the house.</li><li>Check the downspout size (2×3" or 3×4") before buying a diverter.</li></ul>
<h3>Option A: buy barrels (simplest)</h3>
<ul><li><b>Barrels:</b> Great American Rain Barrel, 60 gal, made in Hyde Park, MA from used olive drums. Each comes with a lid, screen, spigot and two 3/4" overflow ports for linking. About $112–150 each online (Nov 2026). Many MA towns sell them for $80–89 each spring.</li><li><b>Diverter:</b> a kit such as EarthMinded RBK-0001, about $40 at Home Depot (Nov 2026). It sends water back down the spout when the barrels are full, or in winter.</li></ul>
<h3>Option B: build from food-grade drums (cheapest)</h3>
<ul><li><b>Drum:</b> A 55-gallon food-grade HDPE drum with a lid, opaque blue or black. Ask what it held. Skip anything that held chemicals, oil or pesticides.</li><li><b>Parts per drum:</b> a 3/4" bulkhead fitting or a uniseal, plus a brass or plastic hose spigot (low on the side); a second 3/4" fitting near the top for overflow and linking; fiberglass window screen over the inlet; a 3/4" hose for linking and overflow; silicone or plumber's tape.</li><li><b>Tools:</b> a drill, a hole saw sized to the fitting's spec sheet (don't guess), a jigsaw or a larger hole saw for the inlet, a utility knife, safety glasses.</li></ul>
<h3>Build steps</h3>
<label class="chk"><input type="checkbox" data-chk="rb1"><span><b>Clean the drums.</b> Wash with dish soap and water, rinse well, and let them dry.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb2"><span><b>Spigot hole.</b> Drill about 3–4" up from the bottom, so a watering can fits under it and sludge stays below. Fit the bulkhead with its gasket inside, then thread in the spigot with plumber's tape.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb3"><span><b>Overflow and link hole.</b> Drill about 2–3" below the top on the side facing the second barrel. Drill the same hole, at the same height, on barrel 2. Add a second overflow on barrel 2 that points to where you want the excess water.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb4"><span><b>Inlet and screen.</b> Cut the inlet in the lid where the diverter hose or downspout lands. Cover it with fiberglass window screen, glued or held with a hose clamp, so mosquitoes and debris stay out. Every opening needs a screen.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb5"><span><b>Base.</b> Clear and level the ground. Lay about 4" of compacted gravel or paver base. Stack cinder blocks 2 courses high (about 16") and check them with a level both ways. A full 60-gallon barrel weighs about 500 lb.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb6"><span><b>Diverter.</b> Mark the downspout at the height the kit says (just above the barrel top). Cut it and fit the diverter, then run its hose to barrel 1's inlet.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb7"><span><b>Link and overflow.</b> Connect barrel 1's overflow to barrel 2 with the 3/4" hose. Run barrel 2's overflow hose to a bed or at least 6–10 ft from the foundation.</span></label>
<label class="chk"><input type="checkbox" data-chk="rb8"><span><b>Test.</b> Run a garden hose into the downspout. Check for leaks at every fitting, check that both barrels fill, and check that overflow goes where you want.</span></label>
<h3>Getting water to the beds</h3>
<ul><li>Barrel pressure is very low, about 0.43 psi per foot of water height above the bed. Standard drip emitters need far more, so they will barely drip.</li><li><b>Works:</b> soaker hoses or drip kits sold for rain barrels or gravity feed. Keep runs short, keep the beds lower than the barrels, and lay one loop per bed under the mulch.</li><li><b>Also works:</b> a watering can filled at the spigot. 2 gallons is about 1/3" on a 10 sq ft patch.</li><li><b>Need pressure?</b> A small submersible pump in the barrel can run normal drip lines. It adds cost and needs power.</li><li><b>Timer:</b> a battery hose timer on the spigot automates watering. Pick one rated for low or zero pressure, since many need house pressure to switch.</li></ul>
<h3>Optional: first-flush diverter</h3>
<p>This is a vertical PVC pipe that fills first with the dirtiest roof water. Once it's full, cleaner water flows on to the barrel. Add a small drain hole or cap at the bottom so it empties between storms. It's worth having if you water vegetables.</p>
<h3>Safe use on vegetables</h3>
<ul><li>Don't drink it. Water the soil at the base of the plants, not the leaves or fruit. That matters most for leafy greens and strawberries.</li><li>After a long dry spell, put the first barrel on flowers. Rinse produce as usual.</li><li>Research on asphalt-shingle runoff is incomplete. Studies found it fairly clean, but not tested food-safe.</li></ul>
<h3>DIY rain gauge</h3>
<p>A clear, straight-sided container (same width top to bottom) works. Put it in the open, away from the roof and trees, and read it with a ruler after each rain. Log it on the Water tab. Straight sides matter: a tapered cup gives wrong readings.</p>
<h3>Spring setup (after the hard freezes)</h3>
<label class="chk"><input type="checkbox" data-chk="rs1"><span>Check the barrels and fittings for winter cracks</span></label>
<label class="chk"><input type="checkbox" data-chk="rs2"><span>Switch the diverter to collect and reconnect the hoses</span></label>
<label class="chk"><input type="checkbox" data-chk="rs3"><span>Check that the screens are intact and the gutters are clear</span></label>
<h3>Winter shutdown (before the first hard freeze)</h3>
<label class="chk"><input type="checkbox" data-chk="rw1"><span>Drain both barrels completely and leave the spigots open</span></label>
<label class="chk"><input type="checkbox" data-chk="rw2"><span>Switch the diverter to winter, or reconnect the downspout</span></label>
<label class="chk"><input type="checkbox" data-chk="rw3"><span>Store the barrels upside down or under cover, and bring in hoses and timers</span></label>
<p class="muted">Prices were checked in Nov 2026 and change often. Sources: Mass.gov rain barrel guide (raise the barrel, screens, overflow), Penn State Extension (vegetable use), the 0.623 gallons per sq ft per inch rule.</p>`},
{id:'g-plan',t:'2027 bed layout (draft)',vis:'priv',s:'Bed 1 gets legumes and Brussels sprouts, Bed 2 gets tomatoes and peppers again, the oval bed gets herbs and peppers. Based on what grew in 2026.',b:`
<h3>What 2026 tells us (your notes)</h3>
<ul><li><b>Bed 1:</b> tomatoes (Beefsteak, a hybrid, Brandywine). None grew. Cow manure added this fall.</li><li><b>Bed 2:</b> peppers. They did okay.</li><li><b>Oval bed:</b> Brussels sprouts, eaten by worms.</li><li>Both 4×8s grew nightshades in 2026, so one of them has to repeat. Bed 2 is the better place to repeat: the peppers grew there, and the tomatoes failed in Bed 1.</li></ul>
<h3>Bed 1: climbers and Brussels sprouts</h3>
<ul><li><b>April:</b> Sugar Snap peas along one long-side wire.</li><li><b>May 29 – Jun 26 (your dates):</b> King of the Garden pole lima along the other long side. It grows to 12 ft, so let it run over the roof wire.</li><li><b>Mid to late June:</b> Seychelles where the peas finish (your window ends Jun 26). Yardlong goes on one end panel.</li><li><b>Brussels sprouts (4 plants, 18" apart)</b> down the center, under their own low hoop of insect netting from transplant day.</li><li>Why: legumes break the nightshade run and leave nitrogen behind. No brassicas grew in this bed in 2026.</li></ul>
<h3>Bed 2: tomatoes and peppers again</h3>
<ul><li><b>4 tomatoes</b> along the wire sides, tied as they grow. Start them indoors from Mar 29, even Groundswell, since direct-sown plants failed. Use black plastic on the soil from April to warm it. 1–2 peppers go in the sunniest gap.</li><li><b>Basils</b> between the tomatoes, <b>marigolds</b> at the corners, <b>1 cucumber hill</b> on an end panel.</li><li><b>Sep 6–10:</b> Thanksgiving turnips go in the cucumber's spot, netted right away.</li><li><b>The rotation check will flag this bed</b> (nightshade two years running). That's expected. Cut the disease risk: mulch the soil, strip leaves below the first fruit, water at the soil, and clear all plant debris in fall. Brandy Boy is the most disease-resistant of your tomatoes.</li></ul>
<h3>Oval metal bed: herbs and extra peppers</h3>
<ul><li>Parsleys, cilantro (resow every 2–3 weeks), garlic chives, nasturtiums at the edge.</li><li>1–2 extra peppers here instead of Bed 2. That's a clean rotation, since brassicas grew here in 2026.</li></ul>
<h3>Outside the beds</h3>
<ul><li><b>Asparagus:</b> a 20–30 year crop, so it needs its own permanent spot. Seed starts indoors Mar 8.</li><li><b>Thyme and sage</b> (perennials): a permanent edge or pots. <b>Sunflowers:</b> the north side of the yard. <b>Lupines and wildflowers:</b> their dormant-sown patches.</li></ul>
<h3>Before planting: check the manure</h3>
<ul><li><b>Raw (fresh) manure:</b> leave at least 120 days between spreading it and harvesting anything that touches the soil (strawberries, greens, roots). Leave at least 90 days for other crops. Spread in fall, that's met by summer.</li><li><b>Herbicide residue:</b> some manure carries long-lasting herbicides from treated hay, which stunt tomatoes, peppers and beans. In early spring, run a pot test: sow 3 bean seeds in soil from Bed 1 and 3 in plain potting mix. Twisted or cupped leaves in the bed soil mean residue.</li></ul>
<h3>2028</h3>
<p>Nightshades move to Bed 1 (after the beans). Legumes and brassicas move to Bed 2. The oval bed can take brassicas again.</p>
<p class="muted">Your 2026 crops are already on the Yard tab. After you confirm this plan, add the 2027 crops there too. This is a draft based on packet spacing; check the space when you mark the beds out. Manure rules: Iowa State, UMaine, UNH Extension.</p>`},
{id:'g-compost',t:'DIY compost bin',vis:'pub',s:'Free soil food for the beds. Build one of two simple bins. Target size: at least 3×3×3 ft (1 cubic yard).',b:`
<h3>Why and how big</h3>
<ul><li>Fall leaves and old straw become compost for the 2–3" top-dressing the beds need every year, about 11–16 cu ft for both 4×8s.</li><li>Size: at least 1 cubic yard (3×3×3 ft) so the pile holds heat (UNH Extension). Much bigger than 5×5×5 ft gets hard to turn and short on air.</li><li>Place it on level ground that drains, near the beds and within hose or barrel reach. Check town rules on distance from property lines.</li></ul>
<h3>Option A: wire hoop bin (cheapest, about 15 minutes)</h3>
<ul><li>12 ft of 4 ft tall welded wire, with the ends overlapped, makes a hoop about 3.6 ft across, about 42 cu ft. Check whether any is left on the 50 ft Everbilt roll from the cage.</li><li>Overlap the ends by 4–6" and clip them with zip ties or wire. Add 2 short stakes or T-posts so it doesn't tip.</li><li>To turn it, unclip the hoop, set it next to the pile, and fork the pile back in.</li></ul>
<h3>Option B: pallet bin (sturdier, holds a lot of leaves)</h3>
<ul><li>Use 4 pallets: 3 for the sides and back, and 1 as a front gate on hinges or wire loops. It makes a cube about 4 ft on a side.</li><li>Only use pallets stamped <b>HT</b> (heat-treated). Skip any stamped <b>MB</b> (methyl bromide) or ones with stains or spills.</li><li>Join the corners with 3" exterior screws, zip ties or wire. Add a second bay later for a turning system.</li></ul>
<h3>What goes in</h3>
<ul><li><b>Browns (carbon):</b> fall leaves, old straw, shredded cardboard, dead plant stalks (healthy ones).</li><li><b>Greens (nitrogen):</b> vegetable and fruit scraps, coffee grounds, fresh grass clippings, healthy garden trimmings.</li><li>Start with about 1–2 parts browns to 1 part greens by volume (UC Extension). Keep it as damp as a wrung-out sponge. Always cover food scraps with leaves.</li><li><b>Keep out:</b> meat, dairy, oils, pet waste, weeds gone to seed, and diseased or pest-infested plants. That includes the 2026 Brussels sprouts: bag them.</li></ul>
<h3>Timing</h3>
<ul><li><b>Now (late fall):</b> build the bin and fill it with leaves. Leaves are your main brown, so stockpile extra bags beside it.</li><li><b>Spring onward:</b> add kitchen scraps and garden greens. Turn it every week or two for faster compost.</li><li><b>Done</b> when it looks and smells like dark, earthy soil. A turned pile takes a few months; an unturned one takes about 12–18 months (UC Master Gardeners).</li><li>Use finished compost on the beds each spring and fall. Screen out any chunks and put them back in the pile.</li></ul>
<h3>Shopping list</h3>
<label class="chk"><input type="checkbox" data-chk="cb1"><span>Welded wire, 4 ft tall, 12 ft (check for leftover first) <b>or</b> 4 HT-stamped pallets</span></label>
<label class="chk"><input type="checkbox" data-chk="cb2"><span>Heavy zip ties or tie wire. For pallets: 3" exterior screws or 2 gate hinges</span></label>
<label class="chk"><input type="checkbox" data-chk="cb3"><span>2 short stakes or T-posts (wire hoop only)</span></label>
<label class="chk"><input type="checkbox" data-chk="cb4"><span>A garden fork or compost aerator</span></label>
<label class="chk"><input type="checkbox" data-chk="cb5"><span>Optional: a compost thermometer, and a lidded kitchen bin for scraps</span></label>
<p class="muted">Free sources: Ask local stores for pallets, and check that they're HT. Use your own leaves, and neighbors often bag theirs in fall. Sizes are from UNH, UC and Colorado State Extension. I didn't check prices here.</p>`},
{id:'g-seed',t:'Indoor seed-starting setup',vis:'pub',s:'One 4 ft light, a heat mat and one 72-cell tray cover everything you start indoors. About $75 for the light, mat and mix, plus a tray and a timer.',b:`
<h3>What you start indoors (from your plan)</h3>
<ul><li><b>Feb 22:</b> rosemary, sage. <b>Mar 1:</b> thyme, moss verbena, dichondra test. <b>Mar 8:</b> asparagus (soak 24 hours first).</li><li><b>Mar 15:</b> Brussels sprouts (start 6 for 4 plants). <b>Mar 29:</b> SuperSauce, Brandy Boy, Brandywine Pink, and Groundswell this year (2–3 each).</li><li>That fits one 72-cell tray, with room to spare.</li></ul>
<h3>The setup</h3>
<ul><li><b>Light:</b> a 4 ft LED fixture, hung on chains from a wire shelf so you can raise it. Keep it 2–3" above the seedlings, on 14–16 hours a day with a plug-in timer. Most leggy seedlings come from lights hung too high. UNH Extension says the amount of light matters more than whether it's labeled a grow light, so a bright LED shop light works too.</li><li><b>Heat mat:</b> under the tray until the seeds sprout, then off. It helps most with tomatoes, which want 70–75°F to germinate. Clemson notes a mat isn't required in a warm house; it mainly speeds germination.</li><li><b>Air:</b> a small fan on low, or brush your hand over the tops daily, for sturdier stems.</li><li><b>Water:</b> from below (pour into the tray), and keep the mix damp, not soggy. Take the dome off once seedlings show.</li><li><b>Feed:</b> half-strength fertilizer once the true leaves appear. Pot tomatoes up into 3–4" pots around mid-April.</li></ul>
<h3>Shopping list (prices checked Nov 27, 2026)</h3>
<label class="chk"><input type="checkbox" data-chk="ss1"><span><b>4 ft LED light:</b> Dymond 4 ft full-spectrum grow light, $39.99 at Home Depot, or Maxxima 4 ft LED shop light (4800 lumens), $39.99.</span></label>
<label class="chk"><input type="checkbox" data-chk="ss2"><span><b>Heat mat with thermostat:</b> VIVOSUN 10×20.75" mat and digital thermostat set, $29.44 at Home Depot.</span></label>
<label class="chk"><input type="checkbox" data-chk="ss3"><span><b>Seed-starting mix:</b> Jiffy organic 12 qt, $5.98, or Espoma 8 qt, $14.82 (Home Depot). Don't use garden soil.</span></label>
<label class="chk"><input type="checkbox" data-chk="ss4"><span><b>A 1020 tray, a 72-cell insert and a clear dome</b> (price not checked)</span></label>
<label class="chk"><input type="checkbox" data-chk="ss5"><span><b>A plug-in outlet timer</b> (price not checked)</span></label>
<label class="chk"><input type="checkbox" data-chk="ss6"><span><b>3–4" pots</b> for potting up the tomatoes, and plant labels</span></label>
<label class="chk"><input type="checkbox" data-chk="ss7"><span>Optional: a small clip fan, and a wire shelf if you don't have one to hang the light from</span></label>
<h3>Hardening off (reminders are set May 5–12)</h3>
<ul><li>Take 7–10 days. Start in shade for 1–2 hours, add time and sun every couple of days, and bring them in at night until the last few days.</li><li>Water a little less often, but never let them wilt. No fertilizer during hardening off. Skip cold, windy or stormy days.</li><li>Transplant on a cloudy day or in the evening, and water right away. Tomatoes and peppers can wait for late May if nights are still cold.</li></ul>
<p class="muted">Sources: UNH, Clemson and Maryland Extension; Burpee's hardening-off guide. The 14–16 hours and 2–3" figures are the common recommendation.</p>`},
{id:'g-lessons',t:'Lessons learned',vis:'priv',s:'What failed, the likely why, and what changes. Add your own with the Lesson type on the Log tab.',b:`
<h3>2026</h3>
<ul>
<li><b>Tomatoes in Bed 1 (Beefsteak, a hybrid, Brandywine): none grew.</b> Cause not known. Possibilities: Groundswell was direct-sown, soil that was cold or low in fertility (the Oct meter read fertility as low), or late planting.<br><b>Change for 2027:</b> start every tomato indoors under a light, check that the soil is 60°F+ before transplanting, harden them off over 7–10 days, and plant in Bed 2. Cow manure went into the soil this fall, so run a bean pot test for herbicide residue in spring.</li>
<li><b>Brussels sprouts in the oval bed: eaten by green worms, no sprouts.</b> Transplanted in June, which is late, with no netting.<br><b>Change:</b> start Mar 15, transplant mid to late May, net them the same day, check under the leaves every 2 weeks, use Bt if needed, and grow them in Bed 1.</li>
<li><b>Peppers in Bed 2: did okay.</b><br><b>Keep:</b> grow the peppers in Bed 2 again, plus a few in the oval bed.</li>
<li><b>Strawberries: planted Oct 6–7</b>, later than the usual window. Watch how they come through winter, and next time plant in spring or early September.</li>
<li><b>Dormant sowing:</b> not confirmed whether it happened. Next time, log each patch the day you sow it.</li>
</ul>
<p class="muted">These causes are my best guesses from your notes, not confirmed. Correct them with a Lesson entry on the Log tab.</p>`},
{id:'g-oreg',t:'Hot & Spicy oregano',vis:'priv',s:'Burpee lists it as an annual, so treat it as frost-tender.',b:`
<ul><li>Potted: bring it inside, or into an unheated garage, before freezing nights. Give it a sunny window.</li><li>In the ground: frost cloth on freezing evenings and mulch the base. Expect dieback without protection.</li><li>Take a few cuttings (they root in water) as a backup plant.</li><li>Use about half the amount a recipe calls for compared with common oregano.</li><li>Burpee dates for zip 01913: last frost May 15, first frost Oct 5. Set out May 22 – Jun 26.</li></ul>`}
];

