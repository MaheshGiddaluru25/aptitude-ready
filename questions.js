// Add new questions to this list. Keep the same format.
// t = topic, c = company codes, q = question, o = options, a = index of correct option (0 = first), e = explanation
// Company codes: T=TCS I=Infosys W=Wipro A=Accenture C=Cognizant P=Capgemini Z=Amazon O=Others
const BASE=[
{t:"Quantitative",c:"TIW",q:"What is 20% of 150 plus 30% of 200?",o:["80","90","100","110"],a:1,e:"20% of 150 = 30 and 30% of 200 = 60. Together: 90."},
{t:"Quantitative",c:"WC",q:"An item bought for ₹800 is sold for ₹1,000. What is the profit percentage?",o:["20%","25%","30%","15%"],a:1,e:"Profit = 200. Profit % = 200 ÷ 800 × 100 = 25%. Always divide by the cost price."},
{t:"Quantitative",c:"TAP",q:"A can finish a job in 10 days and B in 15 days. Working together, how many days do they need?",o:["5","6","7.5","8"],a:1,e:"Daily work = 1/10 + 1/15 = 5/30 = 1/6, so 6 days."},
{t:"Quantitative",c:"IC",q:"A car travels at 60 km/h for 2.5 hours. How far does it go?",o:["120 km","150 km","160 km","180 km"],a:1,e:"Distance = speed × time = 60 × 2.5 = 150 km."},
{t:"Quantitative",c:"TW",q:"Two numbers are in the ratio 3:5 and their sum is 64. What is the larger number?",o:["24","32","40","48"],a:2,e:"Total parts = 8, so one part = 8. Larger number = 5 × 8 = 40."},
{t:"Quantitative",c:"IZ",q:"How many different arrangements can be made from the letters of LEVEL?",o:["30","60","120","15"],a:0,e:"5 letters with L repeated twice and E repeated twice: 5! ÷ (2! × 2!) = 120 ÷ 4 = 30."},
{t:"Quantitative",c:"AP",q:"Two fair coins are tossed. What is the probability both show heads?",o:["1/2","1/4","1/3","3/4"],a:1,e:"Outcomes: HH, HT, TH, TT. Only one is HH, so 1/4."},
{t:"Quantitative",c:"TIWA",q:"Find the next number: 2, 6, 12, 20, 30, ?",o:["40","42","44","36"],a:1,e:"The gaps grow by 2 each time: +4, +6, +8, +10, so next is +12. 30 + 12 = 42."},
{t:"Quantitative",c:"WP",q:"What is the simple interest on ₹5,000 at 8% per year for 3 years?",o:["₹1,000","₹1,200","₹1,400","₹1,500"],a:1,e:"SI = P × R × T ÷ 100 = 5000 × 8 × 3 ÷ 100 = ₹1,200."},
{t:"Quantitative",c:"TC",q:"The average of 5 numbers is 20. A sixth number, 32, is added. What is the new average?",o:["21","22","23","24"],a:1,e:"Original total = 100. New total = 132. New average = 132 ÷ 6 = 22."},
{t:"Logical",c:"ITW",q:"Pointing to a girl, Ravi says, “She is the daughter of my mother’s only son.” How is the girl related to Ravi?",o:["Sister","Daughter","Niece","Cousin"],a:1,e:"His mother’s only son is Ravi himself. So the girl is Ravi’s daughter."},
{t:"Logical",c:"TPA",q:"If APPLE is coded as BQQMF (each letter moves one step forward), how is MANGO coded?",o:["NBOHP","LZMFN","NBOGP","MBOHP"],a:0,e:"Move every letter one step forward: M→N, A→B, N→O, G→H, O→P. That gives NBOHP."},
{t:"Logical",c:"IZA",q:"Statements: All roses are flowers. All flowers are plants. Conclusions: I. All roses are plants. II. All plants are roses. Which follows?",o:["Only I","Only II","Both","Neither"],a:0,e:"Roses sit inside flowers, which sit inside plants, so I follows. Plants can include many things that are not roses, so II does not."},
{t:"Logical",c:"WC",q:"A man walks 5 km north, turns right and walks 3 km, then turns right again and walks 5 km. How far is he from the start?",o:["3 km","5 km","8 km","13 km"],a:0,e:"North 5 and then south 5 cancel out. Only the 3 km sideways remains."},
{t:"Logical",c:"TI",q:"What is the angle between the hour and minute hands at 3:00?",o:["60°","90°","120°","75°"],a:1,e:"Each hour mark is 30°. At 3:00 the hands are 3 marks apart: 3 × 30 = 90°."},
{t:"Logical",c:"WP",q:"Today is Wednesday. What day will it be after 45 days?",o:["Friday","Saturday","Sunday","Thursday"],a:1,e:"45 ÷ 7 leaves remainder 3. Wednesday + 3 days = Saturday."},
{t:"Verbal",c:"TWC",q:"Choose the word closest in meaning to ABUNDANT.",o:["Scarce","Plentiful","Fragile","Hidden"],a:1,e:"Abundant means existing in large quantities. Plentiful matches. Scarce is the opposite."},
{t:"Verbal",c:"IAP",q:"Choose the correct sentence completion: “Neither of the boys ___ present.”",o:["was","were","are","have"],a:0,e:"“Neither” takes a singular verb, so “was” is correct."},
{t:"Verbal",c:"TC",q:"Choose the opposite of EXPAND.",o:["Contract","Grow","Extend","Spread"],a:0,e:"Expand means to get bigger. Contract means to get smaller."},
{t:"Verbal",c:"TCW",q:"Fill in the blank: “She is very good ___ mathematics.”",o:["at","in","on","of"],a:0,e:"The fixed phrase is “good at” a subject or skill."},
{t:"Data Interpretation",c:"ZAI",q:"Monthly sales were 40 units in January, 50 in February and 60 in March. What is the percentage increase from January to March?",o:["25%","40%","50%","60%"],a:2,e:"Increase = 20. Percentage increase = 20 ÷ 40 × 100 = 50%."},
{t:"Data Interpretation",c:"TZ",q:"In a pie chart of a ₹2,000 budget, one sector spans 90°. How much money does it represent?",o:["₹400","₹500","₹600","₹720"],a:1,e:"90° is 90/360 = 1/4 of the circle. A quarter of ₹2,000 is ₹500."},
{t:"Code Reading",c:"TI",q:"What is printed?\nx = 5\nx = x + 2 * 3\nprint(x)",o:["21","11","10","16"],a:1,e:"Multiplication happens first: 2 × 3 = 6. Then x = 5 + 6 = 11."},
{t:"Code Reading",c:"TCP",q:"What is the final value of sum?\nsum = 0\nfor i = 1 to 4:\n    sum = sum + i",o:["4","10","24","6"],a:1,e:"The loop adds 1 + 2 + 3 + 4 = 10."},
{t:"Situational",c:"ZA",q:"A teammate misses a deadline, and it affects your own work. What is the best first step?",o:["Ignore it and hope it resolves","Complain to the manager right away","Talk to the teammate privately, offer help, and escalate only if it continues","Quietly do their work yourself every time"],a:2,e:"Interviewers look for ownership and direct communication. Understand the cause, offer support, and escalate when the problem persists."}
];
