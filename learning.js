// Worked traces and deliberate counterexamples for each lesson.
const GUIDE=[
['Save the class as Main.java. With x = 7, x*x evaluates to 49. println adds a line break. Change x to 50000. To get 2500000000, multiply as 1L*x*x so Java promotes both multiplications to long.','Storing an already overflowed int result in a long cannot repair it. जोड़ने या गुणा करने से पहले type बदलो।'],
['For n=3, i=1 prints one star, i=2 prints two and i=3 prints three. The row count is 3, the print count is 1+2+3=6. Generalizing gives n(n+1)/2.','Move println outside the inner loop. अंदर रखने पर हर star अलग line में आएगा।'],
['For [3,1,4] the accumulator changes 0 → 3 → 4 → 8. Before each step it equals the sum of the elements already visited. An empty input leaves 0.','An array of length n ends at index n−1. i <= a.length lets i reach an invalid index.'],
['[2,2,4] produces {2=1}, then {2=2}, then {2=2,4=1}. merge inserts 1 for a new key. Integer::sum combines old and new for an existing key.','Two distinct String objects can have equal contents. Use Objects.equals(a,b) when a reference may be null.'],
['48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0. The last nonzero remainder is 6. A common divisor of a and b also divides a−qb, so no common divisors are lost.','Use nonnegative inputs here. Math.abs(Integer.MIN_VALUE) does not fit in an int. Widen first.'],
['Insertion sort on [5,2,4,1] grows the prefix as [2,5] → [2,4,5] → [1,2,4,5]. For the last insertion three elements move one place right.','Shifting on >= can move an equal key past another equal key and break stability.'],
['Reverse [2,7,5,9]. Swap positions 0 and 3 to get [9,7,5,2]. Swap 1 and 2 to get [9,5,7,2]. Everything outside the remaining interval is final.','On negative input, a maximum initialized to 0 can report a value absent from the array. Start with a real element.'],
['For [-2,3,-1,4,-5], best sums ending here are −2, 3, 2, 6, 1. The overall best is 6. At 3, discard the preceding −2 because it only makes the sum smaller.','If the task requires one or more elements, initializing best to zero fails on [-5,-2].'],
['Transpose [[1,2],[3,4]] by swapping the off-diagonal entries to obtain [[1,3],[2,4]]. Reversing each row then gives a clockwise rotation [[3,1],[4,2]].','Visiting both (i,j) and (j,i) swaps each pair twice. This in-place version assumes a square matrix.'],
['For k=7, inspect [4,1,6]. Need 3, missing. Store 4. Need 6, missing. Store 1. Need 1, already seen. The pair is at indices 1 and 2.','If you insert first, a single 4 might incorrectly satisfy target 8. Check before inserting.'],
['For [1,4,4,8] with x=4 use [0,4). Mid 2 gives 4 so move r to 2. Mid 1 also gives 4, move r to 1. Mid 0 gives 1, move l to 1. The first valid index is 1.','Returning as soon as you find equality can land on a later duplicate.'],
['Ship [3,2,2] in two days. Capacity 3 needs three days. Capacity 4 works as [3] and [2,2]. The minimum lies between max(weights) and sum(weights).','Writing the predicate is the hard part. With fixed order, start a new day only when adding the next parcel exceeds capacity.'],
['For “aabbc” count a=2, b=2, c=1. Scanning again from the left first finds frequency one at index 4. A second pass preserves original order.','c−a indexing assumes lowercase English letters. Check the specified alphabet before allocating 26 slots.'],
['With [1,2], skip 1 then skip or take 2 to produce [] and [2]. Take 1 then skip or take 2 to produce [1] and [1,2]. Undo 1 when returning.','Saving the same mutable List repeatedly means later changes alter every saved reference. Use new ArrayList<>(path).'],
['For 1 → 2 → 3, save 2 before redirecting 1 to null. Next point 2 to 1, then 3 to 2. At each step prev heads the reversed prefix.','If head.next is overwritten before saving it, the remaining list can become unreachable.'],
['For A → B → C → B, after one move slow=B, fast=C. Next slow=C and fast=C. The meeting occurs inside the cycle.','Compare node references. Equal data in two different nodes does not imply a cycle.'],
['13 is 1101. Applying n & (n−1) gives 1100, then 1000, then 0000. Three updates remove three set bits.','A power-of-two check also needs n>0 because 0 & (0−1) is zero.'],
['For half-open intervals [1,4), [1,2), [2,3), [3,5), choose the last three by finish time. The earlier finish leaves all later compatible options available.','Decide how to treat touching endpoints. For closed intervals sharing an endpoint is overlap.'],
['For [2,1,3,1] with k=4, the first two sum to 3. Adding 3 gives 6, so drop 2. Adding 1 gives 5, so drop the first 1. Maximum valid length is 2.','This rule assumes k≥0 and nonnegative values. A later negative could rescue an earlier excessive sum.'],
['For [2,1,4,3] push 2 then 1. At 4 pop 1 and 2. Both have next greater 4. At the end 4 and 3 are unresolved, so return −1 for them.','Use indices as stack entries when the final answer must be in input order.'],
['For root B with left A and right C, preorder gives BAC, inorder ABC, postorder ACB. The root changes position because the print operation moves.','A binary tree is not automatically sorted. Inorder only guarantees sorted keys under BST ordering.'],
['If the left subtree has height 2 nodes and right subtree 1 node, a path through this root has 3 edges. The root height is 3 nodes. Compare path lengths at every root.','A longest path can lie entirely inside a child subtree. Keep a global best alongside the height result.'],
['Tree root 10, left child 5, and 5’s right child 12. Although 12>5, its inherited upper bound is 10. The validation fails correctly.','For strict integer keys, begin with long bounds so Integer.MIN_VALUE and Integer.MAX_VALUE are legal keys.'],
['Keep the largest two of [4,1,7,3]. Heap contents evolve [4], [1,4], [4,7], [4,7]. The minimum retained key 4 is the second largest.','Check 1≤k≤n before reading peek. A priority queue iterator is not a sorted traversal.'],
['With 0→1, 0→2 and 1→3, the queue starts with 0. Visiting 0 puts 1 and 2 at distance 1. Visiting 1 discovers 3 at distance 2.','For disconnected graphs a single start misses other components. Loop over all unvisited vertices when counting components.'],
['Edges A→B cost 4, A→C cost 1, C→B cost 2. Relax from A, then C updates B from 4 to 3. Ignore the stale entry for B with distance 4.','For a prerequisite graph, if the zero-indegree queue empties before V vertices are processed, a directed cycle remains.'],
['At stair 0 there is one empty sequence of jumps. Counts for stairs 0 to 4 are 1,1,2,3,5. The last jump must be either one step or two steps.','Counts grow quickly. Use long or BigInteger when constraints exceed int.'],
['ABC and AC have LCS length 2. Match A, carry that length across B, then match C. A subsequence can skip B, while a substring cannot.','In 0/1 knapsack, increasing capacity can reuse the same item in one iteration. Walk backward.'],
['For abab, prefix lengths are [0,0,1,2]. After matching abab, the suffix ab can act as a prefix for a later match. In a trie, cat and car share nodes c and a.','A prefix node does not prove a word exists. Track an end-of-word flag separately.'],
['Describe two sum aloud. First try every pair, then preserve a set of seen values. Check target−x before inserting x. Test [3] and [3,3] with target 6.','State whether the required output is a boolean, a pair of values or indices. The choice changes what your map must store.']
];
const REVIEW=[
['Which principle protects an account balance with private fields and validated methods?','Design a withdraw method. What should happen when amount exceeds the balance?'],
['How is an overridden instance method usually selected?','Explain which method runs when an Animal reference points to a Dog object.'],
['Which kind of multiple inheritance does a Java class support directly?','Choose a shared interface for email and SMS notifications. Which behavior belongs to each class?'],
['Which construct can close a file even when reading throws an exception?','Explain how you would report a file error and still release the handle.'],
['Which hash rule must be true for a correct Java key?','Imagine changing a key’s ID after insertion. Why can lookup stop working?'],
['What maintains the relationship from an order to an existing customer?','Split a table that repeats department names in every student record.'],
['Which join retains every left row, even with no match?','Write a query to include students who have no assigned department.'],
['Which property prevents half a transfer from being committed?','A debit succeeds and a credit fails. Explain rollback.'],
['Which SQL clause filters groups by COUNT(*)?','Find departments with at least five students. Which column would you consider indexing?'],
['What is reading an uncommitted change called?','Explain what the second transaction may see if the first rolls back.'],
['Which resource does each thread usually have separately?','Why do threads of one process need synchronization when updating the same variable?'],
['Which scheduling strategy rotates processes in time slices?','Trace two jobs requiring 5 and 3 units with a quantum of 2, arriving together.'],
['Which condition is necessary for deadlock?','Give both threads the same lock order. Which condition does this remove?'],
['Which cache holds recently used address translations?','Distinguish a TLB miss from a page fault. Can the first happen without the second?'],
['What can protect a shared counter so only one thread enters at a time?','Explain how two unsynchronized increments can result in just one update.'],
['Which transport provides an ordered byte stream?','Why might an application prefer to handle lost datagrams itself?'],
['Which service resolves domain names to IP addresses?','Describe the path from typing a URL to the first HTTP response.'],
['Which device forwards IP packets between networks?','Compare a switch and a router using your college lab as an example.'],
['What is the normal sequence for opening a TCP connection?','How does acknowledging a sequence number help the sender?'],
['What belongs in a strong fresher introduction?','Record a 45-second introduction using your real course, skills and one project.'],
['How can you demonstrate engineering judgment when presenting a project?','Explain one design decision, one alternative and one test you actually ran.'],
['What is a constructive way to respond to an unfamiliar technical topic?','Practise asking for a small example and reasoning from it in simple English.'],
['What does STAR mean in a behavioral interview?','Use a group assignment to explain what you personally changed and how the team benefited.']
];
REVIEW.forEach(([question],i)=>{ALL_QUIZ[i+30].q=question});
ALL_QUIZ[2].why='An array scan touches each of n values once. Total work grows linearly.';
ALL_QUIZ[3].why='HashSet stores unique elements. Adding an equal object again leaves its size unchanged.';
ALL_QUIZ[4].why='48 = 2×18+12, 18 = 1×12+6 and 12 = 2×6. The GCD is 6.';
ALL_QUIZ[6].why='The two pointers and one temporary variable require constant auxiliary space.';
ALL_QUIZ[9].why='With a well-distributed hash function, the average lookup takes constant time.';
ALL_QUIZ[10].why='The first 4 is at zero-based index 1. Lower bound keeps searching left on equality.';
ALL_QUIZ[15].why='Slow and fast are just two node references, regardless of list length.';
ALL_QUIZ[20].why='Inorder visits the left subtree, emits the root and then visits the right subtree.';
ALL_QUIZ[23].why='A natural-order integer PriorityQueue returns the smallest value from peek().';
const APTGUIDE=[
['Percentages','बदलाव को मूल value से divide करके 100 से multiply करो। Successive changes multiply.','₹500 पर 20% बढ़े तो ₹600। फिर 20% घटे तो ₹480. The base changed.'],
['Ratio & proportion','दोनों हिस्सों को जोड़कर total से एक unit की value निकालो।','Split 180 in 2∶3. Each unit is 36. The shares are 72 and 108.'],
['Time & work','एक दिन का काम 1/d है। साथ काम करने पर rates जोड़ो।','6 days and 3 days give 1/6 + 1/3 = 1/2 per day. Together they take 2 days.'],
['Number series','पहले consecutive अंतर निकालो। फिर second differences, ratios और alternating steps देखो।','3, 6, 11, 18 has gaps 3, 5, 7. With consecutive odd gaps, the next value is 27.'],
['Speed & distance','इकाइयाँ एक रखो। Speed equals distance divided by time. Multiply km/h by 5/18 for m/s.','A train at 72 km/h moves 20 m/s. It covers 300 m in 15 s.'],
['Averages','Average = total / count. अलग-अलग group size के लिए weighted average लो।','Two scores averaging 70 and three averaging 80 give (140+240)/5 = 76.'],
['Logical deductions','All, some और none को sets की तरह समझो। हर संभव case में सच होने वाली बात चुनो।','If every coder reads and Ravi codes, Ravi reads. You cannot conclude that every reader codes.'],
['Probability','समान संभावना वाले outcomes हों तो favorable cases को total cases से भाग दो।','Two fair independent coins give HH, HT, TH, TT. Exactly one head has probability 2/4.']
];
const addQ=(q,options,answer,why)=>ALL_QUIZ.push({topic:'Aptitude',q,options:options.map(String),answer,why});
for(let i=1;i<9;i++){
 const speed=18*(i+1),d=15*(i+1)*(i+2);
 addQ('At '+speed+' km/h, how many seconds to cover '+d+' m?',[3*(i+2),5*(i+2),6*(i+2)],0,'Convert to '+5*(i+1)+' m/s. Divide '+d+' by this speed.');
 addQ('Five scores average '+(60+i)+'. A sixth score is '+(72+i)+'. New average?',[60+i,62+i,66+i],1,'The new score is 12 above the old mean. The increase is 12/6 = 2.');
 addQ('A bag contains '+i+' red and '+(10-i)+' blue balls. One is drawn uniformly. Probability of red?',[i+'/10',(10+i)+'/20',i+'/20'],0,'There are '+i+' red balls among 10 equally likely choices.');
}
addQ('Every intern has a mentor. Asha is an intern. What must be true?',['All mentors are interns','Asha has a mentor','Asha mentors others'],1,'The rule applies to every intern, including Asha.');
addQ('No lab is open on Friday. Room A is open on Friday. Which follows?',['Room A is a lab','Room A is not a lab','No room opens on Friday'],1,'If Room A were a lab, the first rule would be false.');
addQ('Some students code. Every coder reads. What must follow?',['All students read','Some students read','No students read'],1,'The students who code also read. The information says nothing about the others.');


// Short guided traces. Each has a learner-visible state and a reason for the transition.
const TRACES=[
['Main.java|JDK को source file मिलती है। Class और file का नाम एक सा रखो।','Main.class|javac syntax और types जाँचकर bytecode बनाता है।','x = 7|JVM main method चलाती है। int variable में 7 रखा।','x × x = 49|दोनों operands 7 हैं। println console पर 49 दिखाता है।'],
['i = 1   →   *|j सिर्फ 0 होगा। एक star छपेगा।','i = 2   →   **|j की values 0 और 1 हैं। अब तक तीन stars।','i = 3   →   ***|तीन और stars। कुल 1 + 2 + 3 = 6।','i = 4   →   ****|अब तक 10 stars। i अब 5 होता है और outer loop रुकता है।'],
['[3, 1, 4]    sum = 0|शुरू में कुछ नहीं जोड़ा।','3 + 0 = 3|पहला element जोड़ो।','3 + 1 = 4|दूसरा element जोड़ो।','4 + 4 = 8|तीसरा element जोड़कर 8 return करो।'],
['{}|Map खाली है।','{2=1}|नई key पर count एक से शुरू।','{2=2}|दूसरी बार 2 मिला तो पुरानी count में 1 जोड़ो।','{2=2, 4=1}|4 नई key है। अब दो distinct keys हैं।'],
['(48, 18)|48 को 18 से divide करो।','(18, 12)|पहला remainder 12 है।','(12, 6)|18 का 12 से remainder 6 है।','(6, 0)|Remainder zero है। GCD 6 है।'],
['[5]  2  4  1|पहली value अपने आप sorted है।','[2  5]  4  1|5 को खिसकाकर 2 को आगे लाओ।','[2  4  5]  1|4 को 2 और 5 के बीच रखो।','[1  2  4  5]|तीन elements खिसके। पूरी array sorted है।'],
['[2, 7, 5, 9]|Pointers 0 और 3 पर हैं।','[9, 7, 5, 2]|बाहरी values swap करके pointers अंदर लाओ।','[9, 5, 7, 2]|Pointers एक-दूसरे से आगे निकल गए।'],
['x = −2    ending = −2    best = −2|एक ही element है।','x = 3    ending = 3    best = 3|−2 को जोड़ने से बेहतर है नई शुरुआत।','x = −1    ending = 2    best = 3|−1 अकेले लेने से 3−1 बेहतर है।','x = 4    ending = 6    best = 6|पुरानी sum को बढ़ाओ।','x = −5    ending = 1    best = 6|अंतिम sum छोटी है। अब तक की सबसे बड़ी 6 return करो।'],
['1  2   /   3  4|Slash के बाद दूसरी row है।','1  3   /   2  4|Diagonal के दोनों ओर के elements को swap किया।','3  1   /   4  2|दोनों rows को उलटकर clockwise rotation पूरा किया।'],
['k = 7    seen = {}|अभी कोई value नहीं आई।','x = 4    need = 3|3 नहीं मिला। 4 store करो।','x = 1    need = 6|6 नहीं मिला। 1 store करो।','x = 6    need = 1|1 मिल गया। 1 और 6 मिलकर 7 देते हैं।'],
['[1,4,4,8]    [0,4)|Target 4 का पहला index चाहिए।','mid = 2    [0,2)|Value 4 मिली। उससे पहले भी 4 हो सकता है।','mid = 1    [0,1)|फिर 4 मिला। दाईं boundary 1 पर लाओ।','mid = 0    [1,1)|1 छोटा है। दोनों boundaries 1 पर मिल गईं।'],
['lo = 3    hi = 7|सबसे भारी package से कम क्षमता नहीं चलेगी।','cap = 5    [3,2] [2]|दो दिन में हो गया। hi को 5 करो।','cap = 4    [3] [2,2]|चार भी ठीक है। hi को 4 करो।','cap = 3    [3] [2] [2]|तीन दिन चाहिए। दो दिनों के लिए minimum 4 है।'],
['a a b b c|पहले सभी characters गिनो।','a = 2    b = 2    c = 1|अब original order में लौटो।','index = 4    c|पहली unique value पाँचवीं जगह है।'],
['[]|1 और 2 दोनों skip किए।','[2]|1 छोड़ा, 2 लिया। अब 2 हटाओ।','[1]|1 लेकर 2 छोड़ा।','[1, 2]|दोनों चुने। चार subsets पूरे।'],
['prev = ∅    1 → 2 → 3|सबसे पहले next को बचाओ।','1 → ∅    2 → 3|1 का link बदला।','2 → 1 → ∅    3|2 को 1 से जोड़ा।','3 → 2 → 1 → ∅|3 अब नया head है।'],
['A → B → C → B …|दोनों pointers A पर हैं।','slow = B    fast = C|एक और दो steps बढ़े।','slow = C    fast = C|दोनों एक ही node पर हैं। Cycle मिली।'],
['1101|13 के set bits गिनने हैं।','1100|एक bit हटाया।','1000|दूसरा bit हटा।','0000|तीसरे के बाद zero। Answer 3।'],
['[1,2) [2,3) [1,4) [3,5)|Finish time के अनुसार sort किया।','end = 2    count = 1|पहला interval चुना।','end = 3    count = 2|दूसरा पहले के बाद शुरू होता है।','end = 5    count = 3|[1,4) टकराता है। उसे छोड़कर [3,5) चुनो।'],
['[2]    sum = 2|Limit 4 है।','[2,1]    sum = 3|Best length 2।','[1,3]    sum = 4|3 जोड़ने पर sum 6 हुई, इसलिए 2 हटाया।','[3,1]    sum = 4|1 जोड़कर बाईं 1 हटाई। Best length 2।'],
['Stack [2]|अभी 2 का बड़ा पड़ोसी नहीं मिला।','Stack [2,1]|1 छोटी है इसलिए इसे रखो।','Stack [4]|1 और 2 दोनों को 4 मिला।','Stack [4,3]|इन दोनों के लिए कोई बड़ा element नहीं आया।'],
['Root B   Left A   Right C|Inorder traversal शुरू।','A|बाएँ subtree को पहले पढ़ो।','A B|अब root पढ़ो।','A B C|अंत में दायाँ subtree पढ़ो।'],
['Left height 2|बाईं तरफ leaf तक दो nodes।','Right height 1|दाईं तरफ सिर्फ एक node।','2 + 1 = 3 edges|दो paths जोड़कर root से जाने वाला diameter candidate मिला।'],
['10    (−∞, +∞)|Root किसी भी int range में हो सकता है।','5    (−∞, 10)|बाएँ child को upper bound 10 मिला।','12    (5, 10)|12 अपने parent से बड़ा है, लेकिन ancestor की सीमा से भी बड़ा है। Invalid BST।'],
['[4]|पहला element रखो।','[1,4]|दो entries हैं।','[4,7]|7 को जोड़कर minimum 1 निकालो।','[4,7]|3 आता है और वही निकलता है। Second largest 4।'],
['Queue [0]|Source की दूरी 0 है।','Queue [1,2]|दोनों neighbors की दूरी 1।','Queue [2,3]|1 से 3 पहुँचे, दूरी 2।','Queue []|बाकी nodes निकाले। Distances [0,1,1,2]।'],
['A = 0    B = ∞    C = ∞|Source A को heap में डालो।','A = 0    B = 4    C = 1|A से जाने वाली दोनों edges relax करो।','A = 0    B = 3    C = 1|C से B तक 1 + 2 = 3 बेहतर है।','B = 4 skipped|पुरानी entry हटाओ। Final distance 3।'],
['dp[0] = 1    dp[1] = 1|शुरुआत में एक खाली तरीका है।','dp[2] = 2|1+1 या 2।','dp[3] = 3|पिछली दो counts का योग।','dp[4] = 5|2 + 3 = 5 तरीके।'],
['∅   0 0 0|Columns खाली string, A और AC हैं।','A   0 1 1|A match हुआ।','AB   0 1 1|B तक नई common value नहीं।','ABC   0 1 2|C match। AC की length 2।'],
['a    [0]|पहले character का proper prefix खाली है।','ab    [0,0]|a और b अलग हैं।','aba    [0,0,1]|पहला और अंतिम a match करते हैं।','abab    [0,0,1,2]|अब ab दोनों ओर मिलता है।'],
['[3]    target = 6|क्या एक ही index दो बार चुन सकते हैं? नहीं।','seen = {3}|पहले 3 का complement नहीं मिला।','[3,3]    target = 6|दूसरे 3 को पहले वाला 3 मिल गया। दो अलग indices मौजूद हैं।']
];
const explanations=[
'javac translates source into bytecode in a .class file. The JVM executes that bytecode.',
'The four rows emit 1 + 2 + 3 + 4 = 10 stars.',
'A single visit per element makes work proportional to n.',
'A HashSet checks equality and stores only one copy of each distinct element.',
'48 % 18 is 12, then 18 % 12 is 6. The next remainder is zero.',
'In reverse order, insertion i shifts i elements. Their sum grows as n².',
'Two indices and one swap variable take constant space.',
'The segment [3,−1,4] gives 6. Extending it left would reduce the sum.',
'Each of r rows contains c elements, for r × c visits.',
'A good hash distribution allows expected constant-time access.',
'Index 1 is the first position with value at least 4.',
'The decision boundary must divide possible answers into a false region and a true region, or vice versa.',
'StringBuilder changes its contents without constructing a new String at each append.',
'Every item has two independent choices, so 2⁴ = 16.',
'Redirecting next destroys the original link. Save it before writing.',
'The two pointers occupy constant space even for a long list.',
'Equal bits XOR to zero at every position.',
'The earliest compatible finish leaves maximum room for later intervals.',
'With nonnegative values, removing the leftmost item can only decrease or preserve the sum.',
'Last in, first out means the most recent push is removed first.',
'The left subtree comes first. Visit the current node, then the right subtree.',
'A leaf contains one node on the path to itself, or zero edges.',
'A chain of n nodes may require visiting all n to find the last key.',
'With natural ordering, the smallest integer has highest removal priority.',
'BFS discovers vertices in increasing number of edges from the source.',
'Dijkstra relies on a finalized distance never improving via a negative edge.',
'Memoization starts with the requested state and caches smaller recursive calls.',
'Descending capacity preserves values from the previous item until they are read.',
'The prefix function recovers the longest reusable matched prefix after a mismatch.',
'Input size, value range and output requirements determine which solution is valid.'
];
explanations.forEach((why,i)=>ALL_QUIZ[i].why=why);
ALL_QUIZ[3].q='Which Java collection rejects duplicate elements?';
ALL_QUIZ[10].q='In [1,4,4,8], what is the zero-based lower bound index of 4?';

